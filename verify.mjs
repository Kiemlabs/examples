import { cpSync, mkdtempSync, readdirSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('.', import.meta.url))
const groups = ['demos', 'integrations']
const names = groups.flatMap(group => readdirSync(join(root,group), {withFileTypes:true})
  .filter(entry => entry.isDirectory() && !entry.name.startsWith('.'))
  .map(entry => group + '/' + entry.name))
const filter = process.argv[2]
const projects = names.filter(name => !filter || name === filter)
if (!projects.length) throw Error('Use an exact path, e.g. npm test -- demos/forms')

let routes = 0, links = 0
for (const project of projects) {
  console.log('\nChecking ' + project)
  // Keep the installed version, existing builds and local edits in the original folder intact.
  const cwd = mkdtempSync(join(tmpdir(), 'kiem-example-'))
  // npm 11 exports user-level allow-scripts as a CLI flag during npm test.
  // Read the user's config normally in the child process. Installs never run hooks.
  const env = {...process.env}
  if (env.npm_lifecycle_event) delete env.npm_config_allow_scripts
  const npm = args => execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args,
    {cwd, env, stdio:'inherit', shell:process.platform === 'win32'})
  try {
    cpSync(join(root,project),cwd,{recursive:true,filter:source =>
      !['.git','.kiem','node_modules','dist','.DS_Store'].includes(basename(source)) && !basename(source).startsWith('.env')
    })
    npm(['ci','--ignore-scripts','--no-fund','--no-audit'])
    npm(['test'])
    const cli = join(cwd,'node_modules/kiem/bin/kiem.mjs')
    const config = JSON.parse(readFileSync(join(cwd,'kiem.config.json')))
    const flags = ['check','--links','--json']
    if (!config.node && !config.cloudflare) flags.push('--static')
    if (project === 'demos/seo') flags.push('--seo','--deny-warnings')
    if (!['demos/state','demos/progressive-enhancement'].includes(project)) flags.push('--max-js','0')
    const report = JSON.parse(execFileSync(process.execPath,[cli,...flags],{cwd,encoding:'utf8'}))
    assert.ok(report.ok && report.routes.length)
    routes += report.routes.length
    links += report.routes.reduce((sum,r) => sum + (r.links?.length ?? 0),0)
  } finally {
    rmSync(cwd,{recursive:true,force:true})
  }
}
console.log('Verified ' + projects.length + ' examples, ' + routes + ' routes and ' + links + ' local references.')

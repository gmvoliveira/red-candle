#!/usr/bin/env node
// Bumps the version in package.json, tags it, pushes, and creates a GitHub
// Release with notes generated from the merged pull request titles.
// Usage: npm run release:<patch|minor|major>
import { execSync } from 'node:child_process'

const bump = process.argv[2]
const bumps = ['patch', 'minor', 'major']

const run = (command, options = {}) =>
    execSync(command, { encoding: 'utf8', ...options }).trim()

const fail = (message) => {
    console.error(`release: ${message}`)
    process.exit(1)
}

if (!bumps.includes(bump)) {
    fail(`expected one of ${bumps.join(', ')}, got "${bump ?? ''}".`)
}

const defaultBranch = (() => {
    try {
        return run('git symbolic-ref --short refs/remotes/origin/HEAD').replace(
            /^origin\//,
            '',
        )
    } catch {
        return 'main'
    }
})()

const branch = run('git rev-parse --abbrev-ref HEAD')
if (branch !== defaultBranch) {
    fail(`releases are made from ${defaultBranch}, but you are on ${branch}.`)
}

if (run('git status --porcelain')) {
    fail('the working tree has uncommitted changes.')
}

run(`git fetch origin ${defaultBranch}`, { stdio: 'inherit' })
if (run('git rev-parse HEAD') !== run(`git rev-parse origin/${defaultBranch}`)) {
    fail(`${defaultBranch} is not in sync with origin/${defaultBranch}.`)
}

run(`npm version ${bump} -m "Release v%s"`, { stdio: 'inherit' })
const tag = `v${JSON.parse(run('npm pkg get version'))}`

run(`git push origin ${defaultBranch} --follow-tags`, { stdio: 'inherit' })
run(`gh release create ${tag} --generate-notes --title ${tag}`, {
    stdio: 'inherit',
})

console.log(`Released ${tag}.`)

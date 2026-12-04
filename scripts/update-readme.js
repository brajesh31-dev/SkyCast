'use strict';

const fs = require('fs');
const { execFileSync } = require('child_process');

const repository = process.env.GITHUB_REPOSITORY;
if (repository !== 'brajesh31-dev/SkyCast') throw new Error('Unexpected repository');

function api(resource) {
  return JSON.parse(execFileSync('gh', ['api', resource], { encoding: 'utf8' }));
}

function lastCompleted(workflow) {
  return api('repos/' + repository + '/actions/workflows/' + workflow +
    '/runs?branch=main&status=completed&per_page=1').workflow_runs[0];
}

function summarize(run) {
  return run ? '[' + run.conclusion + '](' + run.html_url + ') at `' +
    run.head_sha.slice(0, 7) + '`' : 'No completed run';
}

const repo = api('repos/' + repository);
const ci = lastCompleted('ci.yml');
const deployment = lastCompleted('deploy-pages.yml');
const docs = fs.readdirSync('docs').filter(name => name.endsWith('.md')).length;
const start = '<!-- skycast-status:start -->';
const end = '<!-- skycast-status:end -->';
const readme = fs.readFileSync('README.md', 'utf8');
const from = readme.indexOf(start);
const to = readme.indexOf(end);
if (from < 0 || to <= from || readme.lastIndexOf(start) !== from || readme.lastIndexOf(end) !== to) {
  throw new Error('Invalid status markers');
}

const lines = [
  start, '',
  '| Signal | Latest recorded value |',
  '| --- | --- |',
  '| Stars / forks | ' + repo.stargazers_count + ' / ' + repo.forks_count + ' |',
  '| Technical Markdown files | ' + docs + ' |',
  '| Validation | ' + summarize(ci) + ' |',
  '| Pages workflow | ' + summarize(deployment) + ' |',
  '', end
];
const updated = readme.slice(0, from) + lines.join('\n') + readme.slice(to + end.length);
if (updated !== readme) fs.writeFileSync('README.md', updated);

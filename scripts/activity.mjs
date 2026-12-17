import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const query = `query {
  user(login:"Aleczinho") {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`
const { data } = JSON.parse(execFileSync('gh', ['api','graphql','-f','query='+query]))
const { weeks, totalContributions } = data.user.contributionsCollection.contributionCalendar
const days = weeks.flatMap(w => w.contributionDays)
if (days.length < 360 || days.reduce((n,d)=>n+d.contributionCount,0) !== totalContributions)
  throw Error('Incomplete GitHub calendar')

const levels = ['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']
const colors = ['#262626','#59141C','#A51D2D','#D32F3F','#ff8086']
const grid = colors.map(()=>[])
const trail = []
let best = 0, run = 0, active = 0
for (const [i,day] of days.entries()) {
  const x = 24 + Math.floor(i/7)*16, y = 155 + i%7*16
  grid[levels.indexOf(day.contributionLevel)].push(`M${x} ${y}h12v12h-12Z`)
  if (day.contributionCount) {
    best = Math.max(best, ++run)
    active++
    trail.push([x+6,y+6])
  } else run = 0
}
const dates = days[0].date+' — '+days.at(-1).date
for (const lang of ['en','pt']) {
  const labels = lang==='en' ? ['contributions','active days','longest run'] :
    ['contribuições','dias ativos','maior sequência']
  const stats = [totalContributions,active,best]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="330" viewBox="0 0 900 330">
<title>${stats.map((n,i)=>n+' '+labels[i]).join(' · ')} · ${dates}</title>
<style>
@media (prefers-reduced-motion:no-preference) {
  .snake { animation:follow 4.8s linear }
  @keyframes follow {
    0% { stroke-dashoffset:6;opacity:0 }
    5%,90% { opacity:1 }
    100% { stroke-dashoffset:-100;opacity:0 }
  }
}
</style>
<rect width="900" height="330" fill="#0A0A0A" rx="10"/>
<g fill="#F0EEEB" font-family="Arial,sans-serif">
${stats.map((n,i)=>`<text text-anchor="middle" x="${158+292*i}" y="75" font-size="66">${n}${i===2?(lang==="en"?" days":" dias"):""}<tspan x="${158+292*i}" dy="44" font-size="34" fill="#BDBDBD">${labels[i]}</tspan></text>`).join('\n')}
<text x="24" y="305" font-size="29" fill="#BDBDBD">${dates}</text>
</g>
${grid.map((g,i)=>g.length?`<path fill="${colors[i]}" d="${g.join('')}"/>`:'').join('\n')}
${trail.length>1?`<polyline class="snake" opacity="0" points="${trail.join(' ')}" fill="none" stroke="#F0EEEB" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="6 106"/>`:''}
</svg>\n`
  writeFileSync('assets/generated/activity-'+lang+'.svg',svg)
}
console.log({ dates,totalContributions,active,best })
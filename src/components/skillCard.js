export function SkillCard(group){

return `

<div class="skill-card">

<div class="skill-icon">
${group.icon}
</div>

<h3>${group.title}</h3>

<div class="skill-list">

${group.skills.map(skill=>`

<span>${skill}</span>

`).join("")}

</div>

</div>

`

}
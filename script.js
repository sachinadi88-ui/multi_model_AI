function toggleSettings(){

document
.getElementById("settings")
.classList.toggle("hidden")

}

function saveKey(){

const key =
document.getElementById("apikey").value

localStorage.setItem("openrouter_key",key)

alert("API Key Saved!")

}


async function askAI(){

const key =
localStorage.getItem("openrouter_key")

if(!key){

alert("Please add API key in Settings")

return

}

const prompt =
document.getElementById("prompt").value


const models=[

"meta-llama/llama-3-8b-instruct",
"meta-llama/llama-3.3-70b-instruct:free",

"deepseek/deepseek-chat",

"mistralai/mixtral-8x7b-instruct",

"google/gemma-2-9b-it",
"google/gemma-3-27b-it:free",
"google/gemma-3-4b-it:free",

"openai/gpt-oss-20b:free",

"arcee-ai/trinity-large-preview:free",

"cognitivecomputations/dolphin-mistral-24b-venice-edition:free",

"qwen/qwen3-next-80b-a3b-instruct:free",

"nvidia/nemotron-nano-9b-v2:free",

"gryphe/mythomax-l2-13b"

]


const resultsContainer =
document.getElementById("results")

resultsContainer.innerHTML="Loading AI responses..."


const requests = models.map(async(model)=>{

try{

const res = await fetch(
"https://openrouter.ai/api/v1/chat/completions",
{

method:"POST",

headers:{

"Authorization":`Bearer ${key}`,
"Content-Type":"application/json"

},

body:JSON.stringify({

model:model,

messages:[
{
role:"user",
content:prompt
}
]

})

})

const data = await res.json()

let answer="Error"

if(data.choices){

answer =
data.choices[0].message.content

}

return `

<div class="accordion">

<div class="accordion-header" onclick="toggleAccordion(this)">
${model}

</div>

<div class="accordion-content">

${answer}

</div>

</div>

`

}catch{

return `

<div class="accordion">

<div class="accordion-header">

${model}

</div>

<div class="accordion-content">

Error loading response

</div>

</div>

`

}

})


const responses = await Promise.all(requests)

resultsContainer.innerHTML = responses.join("")

}


function toggleAccordion(header){

const content =
header.nextElementSibling

const isOpen =
content.style.display==="block"

document
.querySelectorAll(".accordion-content")
.forEach(el=>el.style.display="none")

if(!isOpen){

content.style.display="block"

}

}
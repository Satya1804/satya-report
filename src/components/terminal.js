const terminalLines = [
  "> Booting Satya.Report v1.0...",
  "> Connecting to candidate dataset...",
  "✓ Data Storytelling Profile Loaded",
  "✓ Case Studies Loaded",
  "✓ Technical Stack Loaded",
  "> Generating Executive Summary...",
  "Executive Summary Generated."
]
const lineDelay = 650
export function startAnimation() {
    const output = document.getElementById("terminalOutput")
    const loadingScreen = document.getElementById("loadingScreen")
    const portfolio = document.getElementById("portfolio")
    let currentLine=0

    function printNextLine(){
        if(currentLine<terminalLines.length){
            output.innerHTML += `<p>${terminalLines[currentLine]}</p>`
            currentLine = currentLine+1
            setTimeout(printNextLine,lineDelay)
        }else{
            setTimeout(() => {
                loadingScreen.classList.add("hidden")
                portfolio.classList.remove("hidden")
            }, 1000)
        }
    }
    printNextLine()
}
// This is a temp array for study sessions created in a single browser session, resets after refresh
const isoDate = new Date().toISOString().slice(0, 10);
console.log(isoDate); 

function updateDurationValue(){
    let duration = $("#duration").val()
    let label = duration === "1" ? "1 hour" : `${duration} hours`
    $("#duration-value").text(label)
}

if (!localStorage.getItem("sessionList")){
    localStorage.setItem("sessionList", JSON.stringify([]))
}else{
    let sessionList = JSON.parse(localStorage.getItem("sessionList"))
    for (let i = 0; i < sessionList.length; i++){
        let session = sessionList[i] 
        let sessionDate = session.date || "No date"
        console.log(session.topic)
        $(".session-list").prepend(
            `<div class="session"><p class="session-topic">${session.topic}</p> <p class="session-duration">${session.duration} hours</p><p class="session-date">${sessionDate}</p></div>`
        )
    }
}

$("#duration").on("input", function(){
    updateDurationValue()
})

$(".session-submit").click(function(e){
   e.preventDefault()
   let sessionList = JSON.parse(localStorage.getItem("sessionList"))
   let topic = $("#stopic").val()
   let duration = $("#duration").val()
   sessionList.push({topic: topic, duration: duration, date: isoDate})
   localStorage.setItem("sessionList", JSON.stringify(sessionList))
   $(".session-form").trigger('reset')
   updateDurationValue()
   console.log(sessionList)
   $(".session-list").prepend(
        `<div class="session"><p class="session-topic">${topic}</p> <p class="session-duration">${duration} hours</p><p class="session-date">${isoDate}</p></div>`
    )
})

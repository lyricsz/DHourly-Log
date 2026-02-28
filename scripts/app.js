//AI assisted me on this project, but I wrote the code by myself.
//TODO: Make it a calender based in the future and make it more userfriendly.

const allDays = []

const allDaysLength = window.localStorage.getItem("DHourLogLength") || 0;

class Day {
    constructor(note, index, log) {
        this.note = note || "Hello";
        this.index = index;
        this.hours = [
            "Zi", "Chou", "Yin", "Mao", "Chen", "Si", "Wu", "Wei", "Shen", "You", "Xu", "Hai"
        ]
        this.hoursLog = log || []
        this.uuid = "UUID" + this.index
        this.appendDay()
    }

    appendDay() {

        //Took care of the generated append DOM
        const summary = document.createElement("summary");
        const details = document.createElement("details");
        summary.textContent = this.note;
        details.appendChild(summary);
        
        this.hours.forEach((hour, index) => {
            const inputTEl = document.createElement("textarea");
            inputTEl.style.width = "95%";
            inputTEl.style.height = "60px";
            const label = document.createElement("label");
            label.textContent = hour;
            if (!this.hoursLog[index]) {
                inputTEl.placeholder = "Please enter something... "
            } else {
                inputTEl.value = this.hoursLog[index];
            }
            label.appendChild(inputTEl);
            inputTEl.setAttribute("class", this.uuid);
            details.appendChild(label);    
        })

        app.appendChild(details);
    }

    save() {
        document.querySelectorAll(`textarea.${this.uuid}`).forEach((el, index) => {
            this.hoursLog[index] = el.value;
            window.localStorage.setItem(this.uuid, this.hoursLog.join("...+++..."));
            console.log(window.localStorage.getItem(this.uuid).split("...+++..."));
        });
    }
}

for (let i = 0; i < allDaysLength; i++) {
    const log = window.localStorage.getItem("UUID" + i);
    if (log) {
        allDays.push(new Day("Day " + (i + 1), i, log.split("...+++...")));
    }
}


addDayBtn.onclick = () => {
    const note = prompt("What's the day sticky note? ");
    allDays.push(new Day(note, allDays.length,));
}

removeDayBtn.onclick = () => { 
    const note = prompt("Which day do you want to remove? (Please enter the note)");
    const index = allDays.findIndex(day => {
        return day.note === note;
    });
    if (index !== -1) {
        allDays.splice(index, 1);
        app.removeChild(app.children[index]);
    }
}

saveBtn.onclick = () => {  
    window.localStorage.setItem("DHourLogLength", allDays.length);

    allDays.forEach((el => {
        el.save()
    }))
}
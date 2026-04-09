const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];
const days = ["SUN", "MON", "TUE", "WED", "THU", "FRY", "SAT"];
const hour = document.getElementById("hour")
const minute = document.getElementById("minute")
const date = document.getElementById("date")
const year = document.getElementById("year")
const day = document.getElementById("day")
const ampm = document.getElementById("am-pm")
const second = document.getElementById("second")
const month = document.getElementById("month")


setInterval(() => {
    const time = new Date
    hour.innerHTML = (time.getHours() < 10 ? "0" : "") + time.getHours()
    minute.innerHTML = (time.getMinutes() < 10 ? "0" : "") + time.getMinutes()
    second.innerHTML =( time.getSeconds() < 10 ? "0" : "") + time.getSeconds()
year.innerHTML = time.getFullYear()
day.innerHTML = days[time.getDay()]
date.innerHTML = time.getDate()
    month.innerHTML = months[time.getMonth()]
    ampm.innerHTML = time.getHours >= 12 ? "AM" : "PM"
    
},1000)

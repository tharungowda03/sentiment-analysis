const button = document.getElementById("analyzeBtn");
const textInput = document.getElementById("textInput");
const loading = document.getElementById("loading");
const result = document.getElementById("result");
alert("JavaScript Loaded");

button.addEventListener("click", async () => {

    const text = textInput.value.trim();

    if(text === ""){
        alert("Please enter some text.");
        return;
    }

    loading.classList.remove("hidden");
    result.className = "hidden";

    try{

        const response = await fetch("http://127.0.0.1:5000/predict",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                text:text
            })
        });

        const data = await response.json();

        loading.classList.add("hidden");

        if(!data.success){

            alert(data.message);
            return;
        }

        result.className = "";

        result.classList.add(data.sentiment.toLowerCase());

        result.innerHTML = `
            <h2>${data.sentiment.toUpperCase()}</h2>
            <br>
            Confidence : ${(data.confidence*100).toFixed(2)}%
        `;

    }

    catch(error){

        loading.classList.add("hidden");

        alert("Cannot connect to backend.\n\nMake sure Flask is running.");
    }

});
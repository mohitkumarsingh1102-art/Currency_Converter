// const Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select")
// const btn = document.querySelector("form button");
// const fromCurr = document.querySelector(".from select");
// const toCurr = document.querySelector(".to select");
// const msg = document.querySelector(".msg");

// document.addEventListener("load",()=>{
//     updateExchangeRate();
// })

// for (let select of dropdowns){
//     for (currcode in countryList){
//         let newOption = document.createElement("option");
//         newOption.innerText = currcode;
//         newOption.value = currcode;
//         if(select.name ==="from" && currcode ==="USD"){
//             newOption.selected = "selected";
//         } else if (select.name ==="to"&& currcode ==="INR"){
//             newOption.selected = "selected";
//         }
//         select.append(newOption);
//     }

//     select.addEventListener("change",(evt)=>{
//         updateFlag(evt.target);
//     })
// }

// const updateFlag = (element) => {
//     let currcode = element.value;
//     let countryCode = countryList[currcode];
//     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//     let img = element.parentElement.querySelector("img");
//     img.src = newSrc;
// };


// btn.addEventListener("click", (evt)=>{
//     evt.preventDefault();
//     updateExchangeRate();
// })

// const updateExchangeRate = async()=>  {
//     let amount = document.querySelector(".amount input");
//     let amtVal = amount.value;
//     if (amtVal ==="" || amtVal < 1){
//         amtVal = 1;
//         amount.value = "1"
//     }
    
//     const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//     // console.log(fromCurr.value.toLowerCase(),toCurr.value.toLowerCase());
//     let response = await fetch(URL);
//     let data = await response.json();
//     let rate = data[toCurr.value.toLowerCase()];
    
//     let finalAmount = amtVal * rate;
//     msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
// }



// NEW  CODE (CORRECTED CODE)



const Base_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const amount = document.querySelector(".amount input");
const msg = document.querySelector(".msg");

// Populate currency dropdowns
for (const select of dropdowns) {

    for (const currcode in countryList) {

        const newOption = document.createElement("option");

        newOption.innerText = currcode;
        newOption.value = currcode;

        if (select.name === "from" && currcode === "USD") {
            newOption.selected = true;
        }

        if (select.name === "to" && currcode === "INR") {
            newOption.selected = true;
        }

        select.append(newOption);
    }

    // Update flag whenever currency changes
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update currency flag
const updateFlag = (element) => {

    const currcode = element.value;
    const countryCode = countryList[currcode];

    const img = element.parentElement.querySelector("img");

    if (countryCode && img) {
        img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    }
};

// Fetch exchange rates with fallback
const fetchExchangeRate = async (from, to) => {

    const primaryURL = `${Base_URL}/${from.toLowerCase()}.json`;

    const fallbackURL =
        `https://latest.currency-api.pages.dev/v1/currencies/${from.toLowerCase()}.json`;

    try {

        let response = await fetch(primaryURL);

        if (!response.ok) {
            throw new Error("Primary API failed");
        }

        return await response.json();

    } catch (error) {

        console.warn("Trying fallback API...");

        const response = await fetch(fallbackURL);

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates.");
        }

        return await response.json();
    }
};

// Update exchange rate
const updateExchangeRate = async () => {

    let amtVal = Number(amount.value);

    // Validate amount
    if (
        amount.value.trim() === "" ||
        !Number.isFinite(amtVal) ||
        amtVal < 0
    ) {
        msg.innerText = "Please enter a valid amount.";
        return;
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    msg.innerText = "Getting exchange rate...";

    try {

        let rate;

        // Same currency conversion
        if (from === to) {
            rate = 1;
        } else {

            const data = await fetchExchangeRate(from, to);

            // New API response structure
            rate = data[from][to];
        }

        // Check whether rate exists
        if (typeof rate !== "number" || !Number.isFinite(rate)) {
            throw new Error("Exchange rate not available.");
        }

        const finalAmount = amtVal * rate;

        // Format result
        const formattedAmount = new Intl.NumberFormat(
            "en-IN",
            {
                maximumFractionDigits: 4
            }
        ).format(finalAmount);

        msg.innerText =
            `${amtVal} ${fromCurr.value} = ${formattedAmount} ${toCurr.value}`;

    } catch (error) {

        console.error("Currency conversion error:", error);

        msg.innerText =
            "Unable to get exchange rate. Please try again.";
    }
};

// Update flags initially
updateFlag(fromCurr);
updateFlag(toCurr);

// Button click event
btn.addEventListener("click", (evt) => {

    evt.preventDefault();

    updateExchangeRate();
});

// Automatically display initial exchange rate
updateExchangeRate();

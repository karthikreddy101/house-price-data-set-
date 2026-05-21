/* PREDICTION */

const predictBtn =
document.getElementById("predictBtn");

const result =
document.getElementById("result");

predictBtn.addEventListener("click", () => {

  const sqft =
  Number(
    document.getElementById("sqft").value
  );

  const bedrooms =
  Number(
    document.getElementById("bedrooms").value
  );

  const bathrooms =
  Number(
    document.getElementById("bathrooms").value
  );

  /* SIMPLE LINEAR REGRESSION */

  const price =

    (sqft * 200)
    +
    (bedrooms * 10000)
    +
    (bathrooms * 15000);

  result.innerHTML =
  `$${price.toLocaleString()}`;

});

/* PRICE TREND CHART */

new Chart(

  document.getElementById("priceChart"),

  {

    type:"line",

    data:{

      labels:[
        "2019",
        "2020",
        "2021",
        "2022",
        "2023"
      ],

      datasets:[{

        label:"Average Price",

        data:[
          250000,
          320000,
          400000,
          480000,
          550000
        ],

        borderColor:"#00bcd4",

        backgroundColor:
        "rgba(0,188,212,0.2)",

        fill:true,

        tension:0.4

      }]

    }

  }

);

/* BEDROOM ANALYSIS */

new Chart(

  document.getElementById("bedroomChart"),

  {

    type:"bar",

    data:{

      labels:[
        "1 BHK",
        "2 BHK",
        "3 BHK",
        "4 BHK",
        "5 BHK"
      ],

      datasets:[{

        label:"Average Price",

        data:[
          120000,
          240000,
          380000,
          520000,
          700000
        ],

        backgroundColor:[
          "#2196f3",
          "#7c4dff",
          "#00bcd4",
          "#ff9800",
          "#e91e63"
        ],

        borderRadius:10

      }]

    },

    options:{

      responsive:true,

      plugins:{
        legend:{
          display:false
        }
      }

    }

  }

);
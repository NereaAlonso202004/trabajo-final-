const ctx = document.getElementById("temperaturaChart").getContext("2d");

const labels = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];

const data = [0, 1, 3, 8, 7, 5];

new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [
      {
        label: "Temperatura (ºC)",
        data: data,
        borderWidth: 2,
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        tension: 0.3,
        pointRadius: 4,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Wroclaw (Breslavia), Polonia",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Hora del dia",
        },
      },
      y: {
        title: {
          display: true,
          text: "Temperatura (ºC)",
        },
        beginAtZero: true,
      },
    },
  },
});

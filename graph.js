// ======================================
// Chart
// ======================================

let graph = null;

// ======================================
// Initialize Chart
// ======================================

function initializeGraph() {

    const canvas = document.getElementById("graphCanvas");

    graph = new Chart(canvas, {

        type: "line",

        data: {

            labels: [],

            datasets: [{

                label: "Y Position",

                data: [],

                borderColor: "#1976d2",

                backgroundColor: "rgba(25,118,210,0.15)",

                borderWidth: 2,

                pointRadius: 4,

                tension: 0.15,

                fill: false

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            animation: false,

            scales: {

                x: {

                    title: {

                        display: true,

                        text: "Time (s)"

                    }

                },

                y: {

                    title: {

                        display: true,

                        text: "Position"

                    }

                }

            }

        }

    });

}

// ======================================
// Update Graph
// ======================================

function updateGraph() {

    if (!graph) {

        initializeGraph();

    }

    let labels = [];

    let values = [];

    const type = graphType.value;

    for (const point of trackingPoints) {

        labels.push(point.time.toFixed(3));

        if (type === "x") {

            values.push(point.x);

        }

        else if (type === "y") {

            values.push(point.y);

        }

        else {

            values.push(
                Math.sqrt(
                    point.x * point.x +
                    point.y * point.y
                )
            );

        }

    }

    graph.data.labels = labels;

    graph.data.datasets[0].data = values;

    if (type === "x") {

        graph.data.datasets[0].label = "X Position";

        graph.options.scales.y.title.text = "X (cm)";

    }

    else if (type === "y") {

        graph.data.datasets[0].label = "Y Position";

        graph.options.scales.y.title.text = "Y (cm)";

    }

    else {

        graph.data.datasets[0].label = "Distance";

        graph.options.scales.y.title.text = "Distance (cm)";

    }

    graph.update();

}

// ======================================
// Clear Graph
// ======================================

function clearGraph() {

    if (!graph) return;

    graph.data.labels = [];

    graph.data.datasets[0].data = [];

    graph.update();

}

// ======================================
// Export CSV
// ======================================

function exportCSV() {

    if (trackingPoints.length === 0) {

        alert("No tracking data to export.");

        return;

    }

    let csv =
        "Frame,Time(s),X(cm),Y(cm)\n";

    trackingPoints.forEach(point => {

        csv +=
            point.frame + "," +
            point.time.toFixed(3) + "," +
            point.x.toFixed(3) + "," +
            point.y.toFixed(3) + "\n";

    });

    const blob = new Blob(
        [csv],
        {
            type: "text/csv"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "tracking_data.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}

// ======================================
// Export JSON
// ======================================

function exportJSON(){

    if(trackingPoints.length===0){

        alert("No tracking data.");

        return;

    }

    const blob = new Blob(

        [

            JSON.stringify(

                trackingPoints,

                null,

                4

            )

        ],

        {

            type:"application/json"

        }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "tracking_data.json";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}

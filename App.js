

const heading = React.createElement("h1", { id: "parent" }, [
    React.createElement("div", { id: "child" }, [
        React.createElement("h1", {}, "This is h1 tag inside"),
        React.createElement("h2", {}, "This is h2 tag"),

    ]),
    React.createElement("div", { id: "child2" }, [
        React.createElement("p", {}, "this is paragraph tag"),
        React.createElement("p", {}, "This p2 tag"),
    ]),
]);



console.log(heading); //object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);
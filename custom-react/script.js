let rootEle = document.getElementById("root");
function customCreateEle(reactCreateEle, rootEle) {
  let input = document.createElement("input");
  input.setAttribute("value", reactCreateEle.props.value);
  input.setAttribute("type", reactCreateEle.props.type);
  input.setAttribute("placeholder", reactCreateEle.props.placeholder);
  rootEle.appendChild(input);
}

let reactCreateEle = {
  type: "input",
  props: {
    value: "input value",
    type: "text",
    placeholder: "this is placeholder",
  },
  //children
  //evaluavated variable
};
customCreateEle(reactCreateEle, rootEle);

function getValue() {
    let newElement = document.createElement("li");
    let input = document.querySelector( "input" );

    newElement.innerText = input.value;
    // newElement.innerHTML = ("<a>"+input.value+"</a>");
    let selectElement = document.querySelector("ol");

    // selectElement.append("Text Node",newElement) // can add text node
    // selectElement.appendChild("Text Node",newElement) // can't add text node - output Uncaught TypeError: Failed to execute 'appendChild' on 'Node': parameter 1 is not of type 'Node'.
    // selectElement.appendChild(newElement)
    // console.log( newElement);
    
    // selectElement.insertBefore( newElement, selectElement.children[2]);
                                // addElement,   position or reference EX: where i need to add
    // selectElement.replaceChild( newElement, selectElement.children[2])                                
    // selectElement.removeChild(selectElement.children[2])                                
    // selectElement.remove()   // it removes all                             

    // Style manipulating another is Dynamic Cascading
    newElement.style.color = "red";
    selectElement.prepend( newElement )

    console.log(newElement);
    
}

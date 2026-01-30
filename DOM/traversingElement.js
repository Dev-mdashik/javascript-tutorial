// parent
function traversingParent() {    
    let getElement = document.querySelector( ".child1" )
    console.log( getElement.parentElement );
    console.log( getElement.parentNode );

    let getElement0 = document.querySelector( "html" );
    console.log( getElement0.parentElement );
    console.log( getElement0.parentNode );
}
// traversingParent()

// Node -> Element Node, text node, attribute node, document

//child
function selectChild() {
    let getChildElement = document.querySelector( ".parent" );
    console.log( getChildElement.childElementCount );
    console.log( getChildElement.childNodes );
    console.log( getChildElement.children );
    console.log( getChildElement.firstChild );
    console.log( getChildElement.firstElementChild );
    console.log( getChildElement.lastChild );
    console.log( getChildElement.lastElementChild );
}
// selectChild()


// siblings

function selectSiblings() {
    let child = document.querySelector(".child1")
    console.log( child.nextSibling );
    console.log( child.nextElementSibling );
    console.log( child.previousSibling );
    console.log( child.previousElementSibling );
    
}
// selectSiblings()
import Header from './Header.jsx'
function NewQuote() {
    console.log("Quote page loaded");
    var s = Header(false, false);
    return(
        <>
        {s} 
        <div id="newQuote">
            <button onClick={mowingQuote} className="fullWidthButton">Mowing</button>
            <button onClick={landscapingQuote} className="fullWidthButton">Landscaping</button>
            <button onClick={snowRemovalQuote} className="fullWidthButton">Snow Removal</button>
            <button onClick={powerWashingQuote} className="fullWidthButton">Power Washing</button>
            <button onClick={leafRemovalQuote} className="fullWidthButton">Leaf Removal</button>
        </div>
    </>)
}

function mowingQuote() {
    console.log("Mowing Quote button clicked");
}

function landscapingQuote() {   
    console.log("Landscaping Quote button clicked");
}

function snowRemovalQuote() {
    console.log("Snow Removal Quote button clicked");
}

function powerWashingQuote() {
    console.log("Power Washing Quote button clicked");
}

function leafRemovalQuote() {
    console.log("Leaf Removal Quote button clicked");
}
export default NewQuote;
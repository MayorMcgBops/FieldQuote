import openMenu from '../app.jsx'
function Header(lines, account) {
    if(lines != false && account != true) {
        var lines = "Filled";
        var account = "NoFill";
    } else if (lines != true && account != false) {
        var lines = "NoFill";
        var account = "Filled";
    } else if (lines != true && account != true) {
        var lines = "NoFill";
        var account = "NoFill";
    }
    return(<div id="header">
            <img src={`./icons/lines${lines}.png`} alt="3 lines icon filled in background" className="hdricon" onClick={linesClick}></img>
            <button onClick={openMenu}>FIELD QUOTE</button>
            <img src={`./icons/account${account}.png`} alt="generic account picture icon" className="hdricon" onClick={accountClick}></img></div>)
}

function linesClick() {
    console.log("Lines icon clicked");
}  

function accountClick() {
    console.log("Account icon clicked");
} 

export default Header;
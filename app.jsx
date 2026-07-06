import './style.css'
import { createRoot } from 'react-dom/client';
import NewQuote from './jsx/QuotePage.jsx';
import Header from './jsx/Header.jsx'

const container = document.getElementById('root');
const root = createRoot(container);

function openCustomers() {
    console.log("Customers button clicked");
}
function openCalendar() {
    console.log("Calendar button clicked");
}
function openRecentQuotes() {
    console.log("Recent Quotes button clicked");
}
function scheduleAnEvent() {
    console.log("Schedule an Event button clicked");
}
function updatePrices() {
    console.log("Update Prices button clicked");
}
function openQuote() {
    console.log("New Quote button clicked");
    root.render(< NewQuote />);
}
function openMenu() {
    console.log("Menu button clicked");
    root.render(< Menu />);
}
function Menu() {
    console.log("Menu page loaded");
    var s = Header(false, false);
    return(
        <>
        {s} 
        <div id="menu">
        <button onClick={openQuote} className="fullWidthButton">New Quote</button>
        <button onClick={openCustomers} className="fullWidthButton">Customers</button>
        <button onClick={openCalendar} className="fullWidthButton">Calendar</button>
        <button onClick={openRecentQuotes} className="fullWidthButton" >Recent Quotes</button>
        <button onClick={scheduleAnEvent} className="fullWidthButton">Schedule an Event</button>
        <button onClick={updatePrices} className="bottomFWB">Update Prices</button>
    </div>
    </>)
}
root.render(< Menu />);
export default openMenu;
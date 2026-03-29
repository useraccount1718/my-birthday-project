function revealCard(card, text) {
    // This part changes the '?' to your text
    card.innerHTML = text; 
    
    // This part adds the 'revealed' style from your CSS
    card.classList.add('revealed'); 
    
    // Optional: add a little click effect
    card.style.transform = "scale(0.9) rotateY(180deg)";
    setTimeout(() => {
        card.style.transform = "scale(1) rotateY(0deg)";
    }, 200);
}
function openModal(name, location, rating, phone, email,imgSrc) {
    document.getElementById('vendorName').textContent = name;
    
    document.getElementById('vendorLocation').textContent = location;
    document.getElementById('vendorPhone').textContent = phone;
    document.getElementById('vendorEmail').textContent = email;
    document.getElementById('vendorRating').textContent = rating;
    document.getElementById('vendorImage').src = imgSrc;

    const modal = document.getElementById('vendorModal');
    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('vendorModal');
    modal.style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('vendorModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

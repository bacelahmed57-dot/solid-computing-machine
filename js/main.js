// Global Variables
let contacts = [];
const contactsGrid = document.getElementById('contactsGrid');
const searchInput = document.getElementById('searchInput');

// Stats and Subtitle
const totalContactsCount = document.getElementById('totalContactsCount');
const favoritesCount = document.getElementById('favoritesCount');
const emergencyCount = document.getElementById('emergencyCount');
const allContactsSubtitle = document.getElementById('allContactsSubtitle');
const emptyState = document.getElementById('emptyState');

// Sidebar Lists
const favoritesSidebarList = document.getElementById('favoritesSidebarList');
const emergencySidebarList = document.getElementById('emergencySidebarList');

// Modal Elements
const contactModal = document.getElementById('contactModal');
const btnOpenAddModal = document.getElementById('btnOpenAddModal');
const btnCloseModal = document.getElementById('btnCloseModal');
const btnCancelModal = document.getElementById('btnCancelModal');
const contactForm = document.getElementById('contactForm');
const modalTitle = document.getElementById('modalTitle');

// Input Elements
const contactIdInput = document.getElementById('contactId');
const contactNameInput = document.getElementById('contactName');
const contactPhoneInput = document.getElementById('contactPhone');
const contactEmailInput = document.getElementById('contactEmail');
const contactFavoriteInput = document.getElementById('contactFavorite');
const contactEmergencyInput = document.getElementById('contactEmergency');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadContacts();
    renderContacts(contacts);
});

// LocalStorage Functions
function loadContacts() {
    const storedContacts = localStorage.getItem('contacts');
    if (storedContacts) {
        contacts = JSON.parse(storedContacts);
    } else {
        contacts = [];
    }
}

function saveContacts() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Render Functions
function renderContacts(contactsToRender) {
    contactsGrid.innerHTML = '';
    
    // Calculate Stats
    const totalCount = contacts.length;
    const favCount = contacts.filter(c => c.favorite).length;
    const emergCount = contacts.filter(c => c.emergency).length;

    // Update Stats Display
    totalContactsCount.innerText = totalCount;
    favoritesCount.innerText = favCount;
    emergencyCount.innerText = emergCount;
    allContactsSubtitle.innerText = `Manage and organize your ${totalCount} contact${totalCount !== 1 ? 's' : ''}`;

    if (contactsToRender.length === 0) {
        emptyState.classList.remove('d-none');
    } else {
        emptyState.classList.add('d-none');
        
        contactsToRender.forEach((contact) => {
            const initial = contact.name.charAt(0).toUpperCase();
            
            // Randomize avatar color based on ID just for aesthetics
            const colors = ['primary', 'success', 'danger', 'warning', 'info'];
            const colorClass = `bg-${colors[contact.id % colors.length]} bg-opacity-10 text-${colors[contact.id % colors.length]}`;
            
            // Badges
            let badges = '';
            if (contact.favorite) badges += `<i class="fa-solid fa-star text-warning ms-2" title="Favorite"></i>`;
            if (contact.emergency) badges += `<i class="fa-solid fa-heart-pulse text-danger ms-2" title="Emergency"></i>`;

            const cardHTML = `
                <div class="col-md-6 col-xl-6">
                    <div class="card contact-card rounded-4 border-0 shadow-sm h-100">
                        <div class="card-body p-4">
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <div class="d-flex align-items-center gap-3">
                                    <div class="contact-avatar rounded-3 d-flex align-items-center justify-content-center fw-bold ${colorClass}">
                                        ${initial}
                                    </div>
                                    <div>
                                        <h6 class="mb-1 fw-bold text-dark d-flex align-items-center">
                                            ${contact.name}
                                            ${badges}
                                        </h6>
                                        <span class="badge bg-light text-dark border"><i class="fa-solid fa-user me-1 text-muted"></i>Contact</span>
                                    </div>
                                </div>
                                <div class="dropdown d-flex gap-2">
                                    <button class="btn btn-link text-muted p-0 text-decoration-none favorite-btn" onclick="toggleFavorite(${contact.id})" title="Toggle Favorite">
                                        ${contact.favorite ? '<i class="fa-solid fa-star text-warning"></i>' : '<i class="fa-regular fa-star"></i>'}
                                    </button>
                                </div>
                            </div>
                            
                            <div class="mt-4 mb-4">
                                <div class="d-flex align-items-center gap-3 mb-2 text-muted">
                                    <div class="w-20 text-center"><i class="fa-solid fa-phone text-primary opacity-75"></i></div>
                                    <span class="fw-medium small">${contact.phone}</span>
                                </div>
                                ${contact.email ? `
                                <div class="d-flex align-items-center gap-3 text-muted">
                                    <div class="w-20 text-center"><i class="fa-solid fa-envelope text-info opacity-75"></i></div>
                                    <span class="fw-medium small text-truncate">${contact.email}</span>
                                </div>
                                ` : ''}
                            </div>
                            
                            <div class="d-flex justify-content-between align-items-center pt-3 border-top border-light">
                                <div class="d-flex gap-2">
                                    <a href="tel:${contact.phone}" class="action-btn tel-btn" title="Call">
                                        <i class="fa-solid fa-phone small"></i>
                                    </a>
                                    ${contact.email ? `
                                    <a href="mailto:${contact.email}" class="action-btn mail-btn" title="Email">
                                        <i class="fa-solid fa-envelope small"></i>
                                    </a>
                                    ` : ''}
                                </div>
                                <div class="d-flex gap-2">
                                    <button class="action-btn edit-btn border-0" onclick="editContact(${contact.id})" title="Edit">
                                        <i class="fa-solid fa-pen small"></i>
                                    </button>
                                    <button class="action-btn delete-btn border-0" onclick="deleteContact(${contact.id})" title="Delete">
                                        <i class="fa-solid fa-trash small"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            contactsGrid.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    renderSidebars();
}

function renderSidebars() {
    // Render Favorites Sidebar
    const favorites = contacts.filter(c => c.favorite);
    if (favorites.length === 0) {
        favoritesSidebarList.innerHTML = `<div class="text-center py-4 text-muted small">No favorites yet</div>`;
    } else {
        favoritesSidebarList.innerHTML = '';
        favorites.forEach(contact => {
            const initial = contact.name.charAt(0).toUpperCase();
            const colors = ['primary', 'success', 'danger', 'warning', 'info'];
            const colorClass = `bg-${colors[contact.id % colors.length]} bg-opacity-10 text-${colors[contact.id % colors.length]}`;
            
            favoritesSidebarList.insertAdjacentHTML('beforeend', `
                <div class="sidebar-item">
                    <div class="sidebar-avatar ${colorClass}">${initial}</div>
                    <div class="sidebar-info flex-grow-1 text-truncate">
                        <p class="text-dark fw-bold text-truncate" style="font-size: 0.85rem;">${contact.name}</p>
                        <p class="text-muted text-truncate" style="font-size: 0.75rem;">${contact.phone}</p>
                    </div>
                    <a href="tel:${contact.phone}" class="btn btn-sm btn-light rounded-circle p-0 d-flex align-items-center justify-content-center text-success" style="width: 28px; height: 28px;">
                        <i class="fa-solid fa-phone" style="font-size: 0.7rem;"></i>
                    </a>
                </div>
            `);
        });
    }

    // Render Emergency Sidebar
    const emergencies = contacts.filter(c => c.emergency);
    if (emergencies.length === 0) {
        emergencySidebarList.innerHTML = `<div class="text-center py-4 text-muted small">No emergency contacts</div>`;
    } else {
        emergencySidebarList.innerHTML = '';
        emergencies.forEach(contact => {
            const initial = contact.name.charAt(0).toUpperCase();
            const colors = ['primary', 'success', 'danger', 'warning', 'info'];
            const colorClass = `bg-${colors[contact.id % colors.length]} bg-opacity-10 text-${colors[contact.id % colors.length]}`;
            
            emergencySidebarList.insertAdjacentHTML('beforeend', `
                <div class="sidebar-item">
                    <div class="sidebar-avatar ${colorClass}">${initial}</div>
                    <div class="sidebar-info flex-grow-1 text-truncate">
                        <p class="text-dark fw-bold text-truncate" style="font-size: 0.85rem;">${contact.name}</p>
                        <p class="text-muted text-truncate" style="font-size: 0.75rem;">${contact.phone}</p>
                    </div>
                    <a href="tel:${contact.phone}" class="btn btn-sm btn-light rounded-circle p-0 d-flex align-items-center justify-content-center text-danger" style="width: 28px; height: 28px;">
                        <i class="fa-solid fa-phone" style="font-size: 0.7rem;"></i>
                    </a>
                </div>
            `);
        });
    }
}

// Modal Control
function openModal(title = 'Add New Contact') {
    modalTitle.innerText = title;
    contactModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    contactModal.classList.remove('show');
    document.body.style.overflow = '';
    contactForm.reset();
    contactIdInput.value = '';
    
    // Remove validation classes
    const inputs = [contactNameInput, contactPhoneInput, contactEmailInput];
    inputs.forEach(input => input.classList.remove('is-invalid'));
}

btnOpenAddModal.addEventListener('click', () => openModal('Add New Contact'));
btnCloseModal.addEventListener('click', closeModal);
btnCancelModal.addEventListener('click', closeModal);

// Click outside modal to close
contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        closeModal();
    }
});

// Form Validation and Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate
    let isValid = true;
    
    const nameVal = contactNameInput.value.trim();
    const phoneVal = contactPhoneInput.value.trim();
    const emailVal = contactEmailInput.value.trim();
    
    // Name validation
    if (nameVal.length < 3) {
        contactNameInput.classList.add('is-invalid');
        isValid = false;
    } else {
        contactNameInput.classList.remove('is-invalid');
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[0-9\-\+\s\(\)]{8,15}$/;
    if (!phoneRegex.test(phoneVal)) {
        contactPhoneInput.classList.add('is-invalid');
        isValid = false;
    } else {
        contactPhoneInput.classList.remove('is-invalid');
    }
    
    // Email validation (optional)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal !== '' && !emailRegex.test(emailVal)) {
        contactEmailInput.classList.add('is-invalid');
        isValid = false;
    } else {
        contactEmailInput.classList.remove('is-invalid');
    }
    
    if (!isValid) return;
    
    const newContact = {
        id: contactIdInput.value ? parseInt(contactIdInput.value) : Date.now(),
        name: nameVal,
        phone: phoneVal,
        email: emailVal,
        favorite: contactFavoriteInput.checked,
        emergency: contactEmergencyInput.checked
    };
    
    if (contactIdInput.value) {
        // Update
        const index = contacts.findIndex(c => c.id === newContact.id);
        if (index !== -1) {
            contacts[index] = newContact;
            
            Swal.fire({
                title: 'Updated!',
                text: 'Contact has been updated successfully.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    } else {
        // Add
        contacts.unshift(newContact); // Add to beginning
        
        Swal.fire({
            title: 'Added!',
            text: 'Contact has been added successfully.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
        });
    }
    
    saveContacts();
    handleSearch(); // Triggers render Contacts
    closeModal();
});

// Edit Contact
window.editContact = function(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        contactIdInput.value = contact.id;
        contactNameInput.value = contact.name;
        contactPhoneInput.value = contact.phone;
        contactEmailInput.value = contact.email;
        contactFavoriteInput.checked = contact.favorite;
        contactEmergencyInput.checked = contact.emergency;
        
        openModal('Edit Contact');
    }
};

// Delete Contact
window.deleteContact = function(id) {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            contacts = contacts.filter(c => c.id !== id);
            saveContacts();
            handleSearch();
            
            Swal.fire({
                title: 'Deleted!',
                text: 'Contact has been deleted.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
};

// Toggle Favorite
window.toggleFavorite = function(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        contact.favorite = !contact.favorite;
        saveContacts();
        handleSearch(); // Maintain search state when re-rendering
    }
};

// Search Functionality
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (query === '') {
        renderContacts(contacts);
    } else {
        const filteredContacts = contacts.filter(contact => 
            contact.name.toLowerCase().includes(query) ||
            contact.phone.includes(query) ||
            (contact.email && contact.email.toLowerCase().includes(query))
        );
        renderContacts(filteredContacts);
    }
}

searchInput.addEventListener('input', handleSearch);

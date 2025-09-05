document.addEventListener('DOMContentLoaded', function () {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when click on link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    // Active link indicator based on scroll position
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function () {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // ✅ Data Siswa (11 siswa)
    const studentsData = [
        { no: 1, name: "Aan", jurusan: "TKJ", kelas: "10" },
        { no: 2, name: "Alisa Baenatul Kamillah", jurusan: "TKJ", kelas: "10" },
        { no: 3, name: "Muhammad Refa Riandy", jurusan: "TKJ", kelas: "10" },
        { no: 4, name: "Raesya Trihapsari", jurusan: "TKJ", kelas: "10" },
        { no: 5, name: "Raka Setiawan", jurusan: "TKJ", kelas: "10" },
        { no: 6, name: "Rizka Rahmadatul Fadilah", jurusan: "TKJ", kelas: "10" },
        { no: 7, name: "Rizki Ramdani", jurusan: "TKJ", kelas: "10" },
        { no: 8, name: "Aam Imanul Haq", jurusan: "RPL", kelas: "10" },
        { no: 9, name: "Adam Syaefuloh", jurusan: "RPL", kelas: "10" },
        { no: 10, name: "Renita Aisah Ade Mulyani", jurusan: "RPL", kelas: "10" },
        { no: 11, name: "Sayid Agil Agasya", jurusan: "RPL", kelas: "10" } // ✅ siswa ke-11
    ];

    const tableBody = document.getElementById('siswaTableBody');
    const searchInput = document.getElementById('searchInput');

    function renderStudents(students) {
        tableBody.innerHTML = '';
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.no}</td>
                <td>${student.name}</td>
                <td>${student.jurusan}</td>
                <td>${student.kelas}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Initial render
    renderStudents(studentsData);

    // Search functionality
    searchInput.addEventListener('input', function () {
        const searchTerm = this.value.toLowerCase();
        const filteredStudents = studentsData.filter(student =>
            student.name.toLowerCase().includes(searchTerm) ||
            student.jurusan.toLowerCase().includes(searchTerm) ||
            student.kelas.toLowerCase().includes(searchTerm)
        );
        renderStudents(filteredStudents);
    });

    // Animation on scroll (lanjutkan di sini jika ada)
    const animateOnScroll = function () {
        const elements = document.querySelectorAll('.jurusan-card, .gallery-item');
        // Tambahkan animasi jika diperlukan
    };
});

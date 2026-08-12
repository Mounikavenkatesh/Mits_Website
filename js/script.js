document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = contactForm.querySelector('input[type="text"]');
      const email = contactForm.querySelector('input[type="email"]');
      const message = contactForm.querySelector('textarea');
      const button = contactForm.querySelector('button[type="submit"]');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        const status = document.createElement('p');
        status.className = 'form-status error';
        status.textContent = 'Please complete all fields before sending.';

        const existingStatus = contactForm.querySelector('.form-status');
        if (existingStatus) {
          existingStatus.replaceWith(status);
        } else {
          contactForm.appendChild(status);
        }

        return;
      }

      button.disabled = true;
      button.textContent = 'Sending...';

      setTimeout(function () {
        const status = document.createElement('p');
        status.className = 'form-status success';
        status.textContent = 'Thank you. Your enquiry has been noted.';

        const existingStatus = contactForm.querySelector('.form-status');
        if (existingStatus) {
          existingStatus.replaceWith(status);
        } else {
          contactForm.appendChild(status);
        }

        contactForm.reset();
        button.disabled = false;
        button.textContent = 'Send Message';
      }, 350);
    });
  }

  const departmentCards = document.querySelectorAll('.department[data-department]');
  const detailsSection = document.querySelector('.department-details');
  const detailsHeader = detailsSection ? detailsSection.querySelector('.details-header') : null;
  const detailsContent = detailsSection ? detailsSection.querySelector('.details-content') : null;
  const detailsTitle = detailsSection ? detailsSection.querySelector('.details-title') : null;
  const detailsDescription = detailsSection ? detailsSection.querySelector('.details-description') : null;
  const courseList = detailsSection ? detailsSection.querySelector('.course-list') : null;

  const departments = {
    cse: {
      title: 'Computer Science & Engineering',
      description: 'Focuses on software systems, programming, algorithms, databases, cloud services, and application development.',
      courses: ['Data Structures & Algorithms', 'Database Management Systems', 'Operating Systems', 'Computer Networks', 'Web Development', 'Artificial Intelligence']
    },
    aiml: {
      title: 'Artificial Intelligence & Machine Learning',
      description: 'Covers modern AI topics including machine learning, data science, deep learning, natural language processing, and intelligent systems.',
      courses: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Data Mining', 'Computer Vision', 'Reinforcement Learning']
    },
    ece: {
      title: 'Electronics & Communication Engineering',
      description: 'Teaches electronics, communication systems, embedded design, signal processing, and Internet of Things technology.',
      courses: ['Digital Electronics', 'Analog Circuits', 'Microprocessors', 'Communication Systems', 'Signal Processing', 'VLSI Design']
    },
    eee: {
      title: 'Electrical & Electronics Engineering',
      description: 'Builds knowledge in electrical systems, power electronics, control systems, renewable energy, and industrial automation.',
      courses: ['Electrical Machines', 'Power Electronics', 'Control Systems', 'Power Systems', 'Renewable Energy', 'Industrial Automation']
    },
    me: {
      title: 'Mechanical Engineering',
      description: 'Focuses on design, manufacturing, thermodynamics, materials, robotics, and mechanical systems.',
      courses: ['Engineering Mechanics', 'Thermodynamics', 'Manufacturing Processes', 'Fluid Mechanics', 'Machine Design', 'Robotics']
    },
    ce: {
      title: 'Civil Engineering',
      description: 'Explores infrastructure design, construction management, structural engineering, transportation, and environmental systems.',
      courses: ['Structural Analysis', 'Construction Management', 'Geotechnical Engineering', 'Transportation Engineering', 'Fluid Mechanics', 'Environmental Engineering']
    }
  };

  function showDepartmentDetails(departmentKey) {
    const department = departments[departmentKey];
    if (!department || !detailsSection || !detailsContent || !detailsTitle || !detailsDescription || !courseList) return;

    departmentCards.forEach((card) => {
      card.classList.toggle('active', card.dataset.department === departmentKey);
    });

    detailsHeader.style.display = 'none';
    detailsTitle.textContent = department.title;
    detailsDescription.textContent = department.description;

    courseList.innerHTML = department.courses.map((course) => `<li>${course}</li>`).join('');
    detailsContent.classList.remove('hidden');
    detailsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  departmentCards.forEach((card) => {
    card.addEventListener('click', function () {
      showDepartmentDetails(this.dataset.department);
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showDepartmentDetails(this.dataset.department);
      }
    });
  });

  const facilityCards = document.querySelectorAll('.facility[data-facility]');
  const facilitySection = document.querySelector('.facility-details');
  const facilityHeader = facilitySection ? facilitySection.querySelector('.details-header') : null;
  const facilityContent = facilitySection ? facilitySection.querySelector('.details-content') : null;
  const facilityTitle = facilitySection ? facilitySection.querySelector('.details-title') : null;
  const facilityDescription = facilitySection ? facilitySection.querySelector('.details-description') : null;
  const facilityList = facilitySection ? facilitySection.querySelector('.facility-list') : null;

  const facilities = {
    library: {
      title: 'Central Library',
      description: 'A resource-rich center with books, journals, digital archives, and quiet study zones for students and faculty.',
      highlights: ['Extensive print and digital collection', '24/7 reading room', 'Research assistance desk', 'Collaborative study pods']
    },
    labs: {
      title: 'Computer Laboratories',
      description: 'Modern labs equipped for programming, software development, data science, and practical engineering work.',
      highlights: ['High-performance PCs', 'Software development suites', 'AI/ML lab tools', 'Secure network access']
    },
    research: {
      title: 'Innovation & Research',
      description: 'Dedicated spaces for experimentation, prototyping, and interdisciplinary research projects.',
      highlights: ['Maker space and prototyping tools', 'Project mentoring', 'Research collaboration zones', 'Innovation showcases']
    },
    sports: {
      title: 'Sports & Recreation',
      description: 'Facilities designed to support physical wellness, team sports, and recreational activities.',
      highlights: ['Indoor gymnasium', 'Outdoor courts', 'Fitness equipment', 'Recreation events and coaching']
    },
    seminars: {
      title: 'Seminar Halls',
      description: 'Flexible halls for lectures, workshops, conferences, and guest talks.',
      highlights: ['Audio-visual support', 'Multiple seating layouts', 'Event coordination', 'High-capacity spaces']
    },
    support: {
      title: 'Student Support',
      description: 'Campus services for academic guidance, career planning, and student wellbeing.',
      highlights: ['Counseling services', 'Placement support', 'Career workshops', 'Student clubs and activities']
    }
  };

  function showFacilityDetails(facilityKey) {
    const facility = facilities[facilityKey];
    if (!facility || !facilitySection || !facilityContent || !facilityTitle || !facilityDescription || !facilityList) return;

    facilityCards.forEach((card) => {
      card.classList.toggle('active', card.dataset.facility === facilityKey);
    });

    facilityHeader.style.display = 'none';
    facilityTitle.textContent = facility.title;
    facilityDescription.textContent = facility.description;
    facilityList.innerHTML = facility.highlights.map((item) => `<li>${item}</li>`).join('');
    facilityContent.classList.remove('hidden');
    facilitySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  facilityCards.forEach((card) => {
    card.addEventListener('click', function () {
      showFacilityDetails(this.dataset.facility);
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showFacilityDetails(this.dataset.facility);
      }
    });
  });
});

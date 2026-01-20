 
        // Contact Form Functionality
        const contactForm = document.getElementById('contactForm');
        const successMessage = document.getElementById('successMessage');

        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value,
                    timestamp: new Date().toISOString()
                };
                
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                try {
                    // FOR TESTING: Log data to console
                    console.log('Form Data:', formData);
                    
                    // When backend is ready, uncomment this:
                    /*
                    const response = await fetch('/api/contact', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData)
                    });
                    
                    if (!response.ok) {
                        throw new Error('Failed to send message');
                    }
                    */
                    
                    // Simulate success for now
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    successMessage.classList.add('show');
                    contactForm.reset();
                    
                    setTimeout(() => {
                        successMessage.classList.remove('show');
                    }, 5000);
                    
                } catch (error) {
                    console.error('Error:', error);
                    alert('Sorry, there was an error sending your message. Please try again or email us directly.');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            });
        }

        // Email validation
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (this.value && !emailRegex.test(this.value)) {
                    this.classList.add('error');
                    if (!this.nextElementSibling || !this.nextElementSibling.classList.contains('error-message')) {
                        const error = document.createElement('span');
                        error.className = 'error-message';
                        error.textContent = 'Please enter a valid email address';
                        this.parentElement.appendChild(error);
                    }
                } else {
                    this.classList.remove('error');
                    const errorMsg = this.parentElement.querySelector('.error-message');
                    if (errorMsg) errorMsg.remove();
                }
            });
        }
    
         
        // Newsletter Subscription Functionality
        const newsletterForm = document.getElementById('newsletterForm');
        const newsletterMessage = document.getElementById('newsletterMessage');

        if (newsletterForm) {
            newsletterForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const email = document.getElementById('newsletter-email').value;
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    showNewsletterMessage('Please enter a valid email address', 'error');
                    return;
                }
                
                const submitBtn = newsletterForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Subscribing...';
                submitBtn.disabled = true;
                
                try {
                    // FOR TESTING: Log data to console
                    console.log('Newsletter Subscription:', { email, timestamp: new Date().toISOString() });
                    
                    // When backend is ready, uncomment this:
                    /*
                    const response = await fetch('/api/newsletter/subscribe', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ email })
                    });
                    
                    if (!response.ok) {
                        throw new Error('Subscription failed');
                    }
                    */
                    
                    // Simulate success for now
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    showNewsletterMessage('✓ Successfully subscribed! Check your email for confirmation.', 'success');
                    newsletterForm.reset();
                    
                } catch (error) {
                    console.error('Newsletter subscription error:', error);
                    showNewsletterMessage('Subscription failed. Please try again later.', 'error');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            });
        }

        function showNewsletterMessage(message, type) {
            newsletterMessage.textContent = message;
            newsletterMessage.className = 'newsletter-message ' + type;
            
            setTimeout(() => {
                newsletterMessage.className = 'newsletter-message';
            }, 5000);
        }
    


        
               // Project Data
        const projects = [
            {
                id: 1,
                title: "Amazon Rainforest Restoration",
                category: "forest",
                location: "Amazon Basin, Brazil",
                icon: "🌳",
                status: "active",
                description: "Restoring 50,000 acres of degraded rainforest through native tree planting and community partnerships.",
                fullDescription: "Our Amazon Rainforest Restoration project focuses on reversing deforestation in critical areas of the Amazon Basin. Working with indigenous communities, we've established nurseries for native species and created sustainable livelihoods through agroforestry systems.",
                area: "50,000 acres",
                species: "200+ species",
                duration: "2020-2027",
                objectives: [
                    "Plant 5 million native trees by 2027",
                    "Restore critical wildlife corridors",
                    "Train 500 local community members in sustainable forestry",
                    "Monitor and protect restored areas from illegal logging"
                ]
            },
            {
                id: 2,
                title: "Great Barrier Reef Protection",
                category: "marine",
                location: "Queensland, Australia",
                icon: "🐋",
                status: "active",
                description: "Coral restoration and marine protection to save the world's largest coral reef system.",
                fullDescription: "The Great Barrier Reef faces unprecedented challenges from climate change and pollution. Our project combines cutting-edge coral restoration techniques with community education and policy advocacy to protect this UNESCO World Heritage site.",
                area: "2,300 km reef",
                species: "1,500+ species",
                duration: "2019-2025",
                objectives: [
                    "Restore 100 hectares of damaged coral reef",
                    "Establish 5 marine protected zones",
                    "Reduce local pollution sources by 40%",
                    "Engage 10,000 students in marine conservation education"
                ]
            },
            {
                id: 3,
                title: "African Elephant Corridors",
                category: "wildlife",
                location: "Kenya & Tanzania",
                icon: "🐘",
                status: "active",
                description: "Creating and protecting migration corridors for endangered elephant populations.",
                fullDescription: "African elephants require vast territories to thrive. Our corridor project secures key migration routes, reducing human-wildlife conflict while ensuring elephants can access water and food sources year-round.",
                area: "800,000 acres",
                species: "5,000+ elephants",
                duration: "2021-2030",
                objectives: [
                    "Secure 3 critical migration corridors",
                    "Reduce poaching incidents by 80%",
                    "Implement community-based conservation programs",
                    "Install wildlife monitoring technology across corridors"
                ]
            },
            {
                id: 4,
                title: "Monarch Butterfly Migration Project",
                category: "wildlife",
                location: "North America",
                icon: "🦋",
                status: "active",
                description: "Protecting monarch butterfly habitats along their 3,000-mile migration route.",
                fullDescription: "Monarch butterflies undertake one of nature's most spectacular migrations. We're creating pollinator corridors, planting milkweed, and working with farmers to ensure safe passage for millions of monarchs.",
                area: "150,000 acres",
                species: "Monarch butterfly",
                duration: "2022-2028",
                objectives: [
                    "Plant 10 million milkweed plants",
                    "Create 50 pollinator way-stations",
                    "Engage 200 schools in citizen science monitoring",
                    "Reduce pesticide use in migration zones"
                ]
            },
            {
                id: 5,
                title: "Himalayan Snow Leopard Conservation",
                category: "wildlife",
                location: "Nepal & Bhutan",
                icon: "🐆",
                status: "active",
                description: "Protecting the elusive snow leopard and its high-altitude mountain habitat.",
                fullDescription: "With fewer than 7,000 snow leopards remaining in the wild, our project combines anti-poaching efforts, livestock insurance programs, and community engagement to protect this majestic species.",
                area: "500,000 acres",
                species: "200+ snow leopards",
                duration: "2020-2026",
                objectives: [
                    "Reduce human-wildlife conflict by 60%",
                    "Establish community-managed conservation areas",
                    "Train 100 local rangers in wildlife monitoring",
                    "Create sustainable tourism opportunities"
                ]
            },
            {
                id: 6,
                title: "Mangrove Restoration Initiative",
                category: "marine",
                location: "Southeast Asia",
                icon: "🌿",
                status: "active",
                description: "Restoring critical mangrove forests that protect coastlines and support marine biodiversity.",
                fullDescription: "Mangroves are among the most productive ecosystems on Earth. Our restoration efforts in Indonesia, Thailand, and Vietnam are creating resilient coastal barriers while providing livelihoods for local communities.",
                area: "75,000 acres",
                species: "300+ species",
                duration: "2021-2027",
                objectives: [
                    "Plant 15 million mangrove seedlings",
                    "Protect 50 coastal villages from erosion",
                    "Create 2,000 sustainable livelihood opportunities",
                    "Sequester 500,000 tons of carbon"
                ]
            },
            {
                id: 7,
                title: "Sumatran Orangutan Rescue",
                category: "wildlife",
                location: "Sumatra, Indonesia",
                icon: "🦧",
                status: "active",
                description: "Rescuing and rehabilitating critically endangered Sumatran orangutans.",
                fullDescription: "Sumatran orangutans face extinction due to habitat loss. Our rescue center rehabilitates orphaned and displaced orangutans while working to protect their remaining forest habitat.",
                area: "200,000 acres",
                species: "150 orangutans",
                duration: "2018-2025",
                objectives: [
                    "Rescue and rehabilitate 50 orangutans annually",
                    "Release 30 orangutans back to the wild",
                    "Protect 100,000 acres of primary forest",
                    "Support sustainable palm oil alternatives"
                ]
            },
            {
                id: 8,
                title: "Alpine Meadow Biodiversity Study",
                category: "research",
                location: "Swiss Alps",
                icon: "🏔️",
                status: "active",
                description: "Long-term research on climate change impacts on alpine ecosystems.",
                fullDescription: "Alpine ecosystems are early indicators of climate change. Our research station monitors biodiversity shifts, documenting how warming temperatures affect plant and animal communities at high altitudes.",
                area: "50,000 acres",
                species: "400+ species",
                duration: "2019-2030",
                objectives: [
                    "Monitor 50 permanent research plots",
                    "Document climate-induced species shifts",
                    "Publish annual biodiversity assessments",
                    "Train 100 graduate students in alpine ecology"
                ]
            },
            {
                id: 9,
                title: "Community Conservation Kenya",
                category: "community",
                location: "Maasai Mara, Kenya",
                icon: "👥",
                status: "active",
                description: "Empowering Maasai communities to lead conservation efforts while maintaining traditional livelihoods.",
                fullDescription: "Working hand-in-hand with Maasai communities, we're developing conservation enterprises that protect wildlife while providing sustainable income through eco-tourism and sustainable agriculture.",
                area: "300,000 acres",
                species: "Multiple keystone species",
                duration: "2020-2028",
                objectives: [
                    "Establish 10 community conservancies",
                    "Create 500 eco-tourism jobs",
                    "Reduce livestock-predator conflict by 70%",
                    "Generate $2M annual revenue for communities"
                ]
            },
            {
                id: 10,
                title: "Plastic-Free Oceans Campaign",
                category: "marine",
                location: "Global Coastal Cities",
                icon: "♻️",
                status: "active",
                description: "Reducing ocean plastic pollution through coastal cleanups and policy advocacy.",
                fullDescription: "Our global campaign mobilizes volunteers in 50 coastal cities to remove plastic waste while advocating for policies that reduce single-use plastics at the source.",
                area: "1,000+ beaches",
                species: "All marine life",
                duration: "2022-2026",
                objectives: [
                    "Remove 10,000 tons of plastic waste",
                    "Engage 100,000 volunteers worldwide",
                    "Advocate for plastic reduction policies in 20 countries",
                    "Install 200 beach cleanup stations"
                ]
            },
            {
                id: 11,
                title: "Borneo Rainforest Corridor",
                category: "forest",
                location: "Borneo, Malaysia",
                icon: "🌴",
                status: "upcoming",
                description: "Creating wildlife corridors to connect fragmented rainforest habitats.",
                fullDescription: "Borneo's rainforests are increasingly fragmented by development. Our corridor project will reconnect critical habitats, allowing endangered species like orangutans, pygmy elephants, and clouded leopards to move safely between forest patches.",
                area: "250,000 acres",
                species: "1,000+ species",
                duration: "2026-2035",
                objectives: [
                    "Establish 5 major wildlife corridors",
                    "Reforest 50,000 acres of degraded land",
                    "Partner with palm oil companies for sustainable practices",
                    "Create buffer zones around protected areas"
                ]
            },
            {
                id: 12,
                title: "Arctic Wildlife Monitoring",
                category: "research",
                location: "Arctic Circle",
                icon: "🐻‍❄️",
                status: "completed",
                description: "Comprehensive study of Arctic wildlife populations and climate change impacts.",
                fullDescription: "Our five-year Arctic research program documented population trends of polar bears, Arctic foxes, and seabirds while measuring the impacts of rapidly changing ice conditions. The data now informs conservation strategies across the Arctic region.",
                area: "1M+ acres",
                species: "50+ species",
                duration: "2018-2023",
                objectives: [
                    "Monitor 20 indicator species populations",
                    "Document sea ice habitat changes",
                    "Publish comprehensive Arctic biodiversity report",
                    "Train indigenous community scientists"
                ]
            }
        ];

        // DOM Elements
        const projectsGrid = document.getElementById('projectsGrid');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const modal = document.getElementById('projectModal');
        const closeModal = document.getElementById('closeModal');
        const modalBody = document.getElementById('modalBody');
        const modalIcon = document.getElementById('modalIcon');

        // Render Projects
        function renderProjects(category = 'all') {
            const filteredProjects = category === 'all' 
                ? projects 
                : projects.filter(p => p.category === category);

            projectsGrid.innerHTML = filteredProjects.map(project => `
                <div class="project-card" data-id="${project.id}">
                    <div class="project-image">${project.icon}</div>
                    <div class="project-content">
                        <span class="project-category">${project.category}</span>
                        <h3 class="project-title">${project.title}</h3>
                        <div class="project-location">📍 ${project.location}</div>
                        <p class="project-description">${project.description}</p>
                        <div class="project-stats">
                            <div class="stat">
                                <span class="stat-value">${project.area}</span>
                                <span class="stat-label">Area</span>
                            </div>
                            <div class="stat">
                                <span class="stat-value">${project.species}</span>
                                <span class="stat-label">Species</span>
                            </div>
                        </div>
                        <span class="project-status status-${project.status}">
                            ${project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                        </span>
                    </div>
                </div>
            `).join('');

            // Add click listeners
            document.querySelectorAll('.project-card').forEach(card => {
                card.addEventListener('click', () => {
                    const projectId = parseInt(card.dataset.id);
                    showProjectDetails(projectId);
                });
            });
        }

        // Show Project Details in Modal
        function showProjectDetails(projectId) {
            const project = projects.find(p => p.id === projectId);
            if (!project) return;

            modalIcon.innerHTML = `
                <button class="modal-close" id="closeModalBtn">×</button>
                ${project.icon}
            `;

            modalBody.innerHTML = `
                <span class="project-category">${project.category}</span>
                <h2>${project.title}</h2>
                <div class="project-location">📍 ${project.location}</div>
                <span class="project-status status-${project.status}" style="margin: 1rem 0; display: inline-block;">
                    ${project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </span>
                
                <div class="modal-stats">
                    <div class="stat">
                        <span class="stat-value">${project.area}</span>
                        <span class="stat-label">Protected Area</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${project.species}</span>
                        <span class="stat-label">Species Impacted</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${project.duration}</span>
                        <span class="stat-label">Duration</span>
                    </div>
                </div>

                <h3>About This Project</h3>
                <p>${project.fullDescription}</p>

                <h3>Key Objectives</h3>
                <ul class="objectives-list">
                    ${project.objectives.map(obj => `<li>✓ ${obj}</li>`).join('')}
                </ul>

                <h3>Get Involved</h3>
                <p>Want to support this project? You can make a difference through donations, volunteering, or spreading awareness. Contact us to learn more about how you can help protect ${project.title}.</p>
            `;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Add close listener to new button
            document.getElementById('closeModalBtn').addEventListener('click', closeProjectModal);
        }

        // Close Modal
        function closeProjectModal() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Filter Functionality
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                renderProjects(button.dataset.category);
            });
        });

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeProjectModal();
            }
        });

        // Initialize
        renderProjects();
    

        // admin dashboard code

        
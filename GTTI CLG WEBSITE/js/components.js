```
// Function to load Navbar
function loadNavbar() {
    const topBarHTML = `
    < div class="top-bar bg-primary text-white py-2 d-none d-lg-block" style = "background-color: var(--primary-color) !important;" >
        <div class="container d-flex justify-content-between align-items-center">
            <div class="small">
                <i class="bi bi-geo-alt-fill me-2"></i> Shahbaz Pur Road, Rahim Yar Khan
                <span class="mx-3">|</span>
                <i class="bi bi-telephone-fill me-2"></i> +92 68 1234567
            </div>
            <div class="small">
                <a href="#" class="text-white text-decoration-none me-3"><i class="bi bi-facebook"></i></a>
                <a href="#" class="text-white text-decoration-none me-3"><i class="bi bi-twitter-x"></i></a>
                <a href="#" class="text-white text-decoration-none"><i class="bi bi-linkedin"></i></a>
            </div>
        </div>
    </div > `;

    const navbarHTML = `
    < nav class="navbar navbar-expand-lg navbar-light" >
        <div class="container">
            <a class="navbar-brand d-flex align-items-center" href="../index.html">
                <img src="../images/logo.png" alt="GTTI Logo" width="55" height="55" class="d-inline-block align-text-top me-3">
                    <div class="brand-text">
                        <span class="d-block h5 mb-0 fw-bold">GTTI RYK</span>
                        <span class="d-none d-md-block x-small text-muted" style="font-size: 0.7rem;">Govt. Technical Training Institute</span>
                    </div>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto align-items-center">
                    <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="../about.html">About</a></li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="deptDropdown" role="button" data-bs-toggle="dropdown">
                            Departments
                        </a>
                        <ul class="dropdown-menu shadow" aria-labelledby="deptDropdown">
                            <li><a class="dropdown-item" href="../departments/welder.html">Welder</a></li>
                            <li><a class="dropdown-item" href="../departments/auto-machinery.html">Auto & Farm</a></li>
                            <li><a class="dropdown-item" href="../departments/hvacr.html">HVACR</a></li>
                            <li><a class="dropdown-item" href="../departments/machinist.html">Machinist</a></li>
                            <li><a class="dropdown-item" href="../departments/fitter.html">Fitter General</a></li>
                            <li><a class="dropdown-item" href="../departments/electrician.html">Electrician</a></li>
                            <li><a class="dropdown-item" href="../departments/electronics.html">Electronics</a></li>
                            <li><a class="dropdown-item" href="../departments/computer.html">Computer Operator</a></li>
                            <li><a class="dropdown-item" href="../departments/industrial-electronics.html">Industrial Electronics</a></li>
                            <li><a class="dropdown-item" href="../departments/chef.html">Cooking & Baking</a></li>
                            <li><a class="dropdown-item" href="../departments/web-design.html">Web Design</a></li>
                            <li><a class="dropdown-item" href="../departments/draftsman-civil.html">Draftsman Civil</a></li>
                        </ul>
                    </li>
                    <li class="nav-item"><a class="nav-link" href="../courses.html">Courses</a></li>
                    <li class="nav-item"><a class="nav-link" href="../admissions.html">Admissions</a></li>
                    <li class="nav-item"><a class="nav-link btn btn-primary text-white ms-lg-3 px-4 rounded-pill" href="../skillboost.html">SkillBoost Camp</a></li>
                </ul>
            </div>
        </div>
    </nav >
    <div style="margin-top: 0px;" id="nav-offset"></div>`; 

    // Check if we are in root or departments folder to adjust paths
    // Simple check: if current path contains 'departments', go up one level for links
    // Actually, creating a simpler version: assume standard structure.
    // The links above use "../" which assumes files are in a subdir. 
    // This is tricky for index.html which is at root.
    // I will handle this by checking locations.

    const isRoot = !window.location.pathname.includes('/departments/');
    let finalHTML = topBarHTML + navbarHTML;

    if (isRoot) {
        finalHTML = finalHTML.replace(/\.\.\//g, './'); // Replace ../ with ./
        finalHTML = finalHTML.replace('href="./index.html"', 'href="./index.html"'); // ensure home works
    }

    document.getElementById('navbar-placeholder').innerHTML = finalHTML;
    document.getElementById('navbar-placeholder').className = "fixed-top shadow-sm bg-white";
}

// Function to load Footer
function loadFooter() {
    const footerHTML = `
        < footer class="text-white" >
            <div class="container">
                <div class="row">
                    <div class="col-md-4">
                        <h5>GTTI RYK</h5>
                        <p>Government Technical Training Institute, Rahim Yar Khan. Empowering youth with technical skills since 1973.</p>
                    </div>
                    <div class="col-md-4">
                        <h5>Quick Links</h5>
                        <ul class="list-unstyled">
                            <li><a href="../about.html">About Us</a></li>
                            <li><a href="../admissions.html">Admissions</a></li>
                            <li><a href="../courses.html">All Courses</a></li>
                            <li><a href="../contact.html">Contact</a></li>
                        </ul>
                    </div>
                    <div class="col-md-4">
                        <h5>Contact Us</h5>
                        <p><i class="bi bi-geo-alt me-2"></i> Shahbaz Pur Road, Rahim Yar Khan</p>
                        <p><i class="bi bi-telephone me-2"></i> +92 68 1234567</p>
                        <p><i class="bi bi-envelope me-2"></i> info@gttiryk.edu.pk</p>
                    </div>
                </div>
                <div class="copyright">
                    &copy; 2025 GTTI Rahim Yar Khan. All Rights Reserved.
                </div>
            </div>
    </footer > `;

    const isRoot = !window.location.pathname.includes('/departments/');
    let finalHTML = footerHTML;

    if (isRoot) {
        finalHTML = finalHTML.replace(/\.\.\//g, './');
    }

    document.getElementById('footer-placeholder').innerHTML = finalHTML;
}

document.addEventListener('DOMContentLoaded', () => {
    loadNavbar();
    loadFooter();
});

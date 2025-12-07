<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });

    // Sticky Navigation Glow
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });

    // Console Easter Egg
    console.log(
        '%c Portfolio Loaded ',
        'background: #00f3ff; color: #000; font-weight: bold; padding: 4px;'
    );
    console.log('Looking for the source code? Its right here.');

    // --- Global System Monitor Injection ---
    function initSysMonitor() {
        // Inject HTML
        const monitorHTML = `
            <div class="sys-monitor" id="sys-monitor-overlay">
                <div class="sys-header" id="sys-header-drag">
                    <span class="sys-dot"></span>
                    <span class="sys-title">SYS_NET_OP // LIVE</span>
                    <span class="sys-close" id="sys-close-btn" style="margin-left: auto; cursor: pointer; color: #666;">×</span>
                </div>
                <div class="sys-body" id="sys-logs"></div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', monitorHTML);

        const overlay = document.getElementById('sys-monitor-overlay');
        const header = document.getElementById('sys-header-drag');
        const closeBtn = document.getElementById('sys-close-btn');
        const logContainer = document.getElementById('sys-logs');

        // Close Functionality
        closeBtn.addEventListener('click', () => {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        });

        // Drag Functionality
        let isDragging = false;
        let startX, startY, initialLeft, initialTop;

        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;

            // Get computed style for initial position
            const rect = overlay.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;

            // Switch from bottom/right to top/left positioning for dragging
            overlay.style.bottom = 'auto';
            overlay.style.right = 'auto';
            overlay.style.left = `${initialLeft}px`;
            overlay.style.top = `${initialTop}px`;

            header.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            overlay.style.left = `${initialLeft + dx}px`;
            overlay.style.top = `${initialTop + dy}px`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            header.style.cursor = 'grab';
        });


        function addLog(type, msg) {
            const now = new Date();
            const ts = now.toISOString().split('T')[1].slice(0, 8); // HH:MM:SS

            const entry = document.createElement('div');
            entry.className = 'sys-entry';
            entry.innerHTML = `<span class="sys-ts">[${ts}]</span> <span class="sys-type">${type}</span> <span class="sys-msg">${msg}</span>`;

            logContainer.appendChild(entry);

            // Auto scroll
            logContainer.scrollTop = logContainer.scrollHeight;

            // Limit history
            if (logContainer.children.length > 50) {
                logContainer.removeChild(logContainer.firstChild);
            }
        }

        // --- Interaction Logging ---
        // (Logging logic identical to before)
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button, .card');
            if (target) {
                const type = target.tagName.toLowerCase();
                const hash = Math.random().toString(36).substring(7).toUpperCase();
                addLog('USR_ACT', `EXEC_CLICK <${type}::${hash}>`);
            }
        });

        // Log hover intent
        document.body.addEventListener('mouseover', (e) => {
            const target = e.target.closest('a, .btn, .card');
            if (target && !target.dataset.loggedHover) {
                target.dataset.loggedHover = 'true';
                setTimeout(() => target.dataset.loggedHover = '', 1000);

                const rect = target.getBoundingClientRect();
                const coords = `x:${Math.round(rect.x)}_y:${Math.round(rect.y)}`;
                addLog('UI_HOVER', `ELEM_FOCUS [${coords}]`);
            }
        });

        // --- Simulated Deep System/Network Traffic ---
        const sysEvents = [
            { type: 'NET_OUT', msg: 'POST /api/v1/telemetry [200 OK] 14ms' },
            { type: 'WASM_OP', msg: 'Heap resize: 64MB -> 128MB (Alloc)' },
            { type: 'TLS_HS', msg: 'Cipher: TLS_AES_256_GCM_SHA384' },
            { type: 'EDGE_RT', msg: 'Rerouting traffic -> nod_us_east_4' },
            { type: 'V8_OPT', msg: 'JIT Recompilation (TurboFan) triggered' },
            { type: 'SEC_AUD', msg: 'XSS Filter: Clean output verified' },
            { type: 'IDLE_GC', msg: 'Minor GC collection: 1.2MB freed' },
            { type: 'CRDT_UP', msg: 'Vector Clock Sync: {t: 167882}' },
            { type: 'GPU_ACC', msg: 'Compositor layer promoted to texture' },
            { type: 'SOCK_IO', msg: 'Frame received: op_code=0x2 (BIN)' }
        ];

        setInterval(() => {
            if (Math.random() > 0.5) {
                const event = sysEvents[Math.floor(Math.random() * sysEvents.length)];
                addLog(event.type, event.msg);
            }
        }, 2500);

        // Initial connection log
        addLog('SYS_BOOT', 'Kernel loaded. PID: 4920');
        addLog('NET_INIT', 'Uplink established [10Gbps]');
    }

    initSysMonitor();

    // --- Client Reconnaissance ---
    function runRecon() {
        const grid = document.getElementById('recon-grid');
        if (!grid) return;

        const data = {};

        // 1. Basic Navigator
        data['User Agent'] = navigator.userAgent.substring(0, 30) + '...';
        data['Platform'] = navigator.platform;
        data['Cores (Logical)'] = navigator.hardwareConcurrency || 'Unknown';
        data['Memory (RAM)'] = navigator.deviceMemory ? `~${navigator.deviceMemory} GB` : 'Hidden';
        data['Language'] = navigator.language;
        data['Cookies Enabled'] = navigator.cookieEnabled;

        // 2. Screen / Window
        data['Screen Res'] = `${window.screen.width}x${window.screen.height}`;
        data['Pixel Depth'] = `${window.screen.pixelDepth}-bit`;
        data['Window Size'] = `${window.innerWidth}x${window.innerHeight}`;
        data['Timezone'] = Intl.DateTimeFormat().resolvedOptions().timeZone;

        // 3. Network Information (if available)
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (conn) {
            data['Net Type'] = conn.effectiveType;
            data['Downlink'] = `${conn.downlink} Mbps`;
            data['RTT'] = `${conn.rtt} ms`;
            data['Save Data'] = conn.saveData ? 'On' : 'Off';
        }

        // 4. WebGL Renderer (GPU Fingerprint)
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (gl) {
                const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
                if (debugInfo) {
                    data['GPU Vendor'] = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
                    data['GPU Renderer'] = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
                } else {
                    data['GPU'] = 'WebGL Supported (No Debug Info)';
                }
            } else {
                data['GPU'] = 'Not Supported';
            }
        } catch (e) {
            data['GPU'] = 'Error Probing';
        }

        // 5. Battery (Async)
        if (navigator.getBattery) {
            navigator.getBattery().then(battery => {
                const level = Math.round(battery.level * 100) + '%';
                const charging = battery.charging ? 'Charging' : 'Discharging';
                updateReconItem('Battery', `${level} [${charging}]`);
            });
        }

        // Render Initial Data
        Object.entries(data).forEach(([key, val]) => {
            if (key === 'Battery') return; // Handled async
            grid.insertAdjacentHTML('beforeend', `
                <div class="recon-item">
                    <span class="recon-key">${key}</span>
                    <span class="recon-val">${val}</span>
                </div>
            `);
        });

        // Helper for async updates
        function updateReconItem(key, val) {
            grid.insertAdjacentHTML('beforeend', `
                <div class="recon-item">
                    <span class="recon-key">${key}</span>
                    <span class="recon-val">${val}</span>
                </div>
            `);
        }

        // Set Timestamp
        document.getElementById('recon-ts').innerText = 'SCAN COMPLETE // ' + new Date().toLocaleTimeString();
    }

    // Run after a slight delay for dramatic effect
    setTimeout(runRecon, 1000);
});
=======
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });

    // Sticky Navigation Glow
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });

    // Console Easter Egg
    console.log(
        '%c Portfolio Loaded ',
        'background: #00f3ff; color: #000; font-weight: bold; padding: 4px;'
    );
    console.log('Looking for the source code? Its right here.');

    // --- Global System Monitor Injection ---
    function initSysMonitor() {
        // Inject HTML
        const monitorHTML = `
            <div class="sys-monitor" id="sys-monitor-overlay">
                <div class="sys-header" id="sys-header-drag">
                    <span class="sys-dot"></span>
                    <span class="sys-title">SYS_NET_OP // LIVE</span>
                    <span class="sys-close" id="sys-close-btn" style="margin-left: auto; cursor: pointer; color: #666;">×</span>
                </div>
                <div class="sys-body" id="sys-logs"></div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', monitorHTML);

        const overlay = document.getElementById('sys-monitor-overlay');
        const header = document.getElementById('sys-header-drag');
        const closeBtn = document.getElementById('sys-close-btn');
        const logContainer = document.getElementById('sys-logs');

        // Close Functionality
        closeBtn.addEventListener('click', () => {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        });

        // Drag Functionality
        let isDragging = false;
        let startX, startY, initialLeft, initialTop;

        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;

            // Get computed style for initial position
            const rect = overlay.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;

            // Switch from bottom/right to top/left positioning for dragging
            overlay.style.bottom = 'auto';
            overlay.style.right = 'auto';
            overlay.style.left = `${initialLeft}px`;
            overlay.style.top = `${initialTop}px`;

            header.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            overlay.style.left = `${initialLeft + dx}px`;
            overlay.style.top = `${initialTop + dy}px`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            header.style.cursor = 'grab';
        });


        function addLog(type, msg) {
            const now = new Date();
            const ts = now.toISOString().split('T')[1].slice(0, 8); // HH:MM:SS

            const entry = document.createElement('div');
            entry.className = 'sys-entry';
            entry.innerHTML = `<span class="sys-ts">[${ts}]</span> <span class="sys-type">${type}</span> <span class="sys-msg">${msg}</span>`;

            logContainer.appendChild(entry);

            // Auto scroll
            logContainer.scrollTop = logContainer.scrollHeight;

            // Limit history
            if (logContainer.children.length > 50) {
                logContainer.removeChild(logContainer.firstChild);
            }
        }

        // --- Interaction Logging ---
        // (Logging logic identical to before)
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button, .card');
            if (target) {
                const type = target.tagName.toLowerCase();
                const hash = Math.random().toString(36).substring(7).toUpperCase();
                addLog('USR_ACT', `EXEC_CLICK <${type}::${hash}>`);
            }
        });

        // Log hover intent
        document.body.addEventListener('mouseover', (e) => {
            const target = e.target.closest('a, .btn, .card');
            if (target && !target.dataset.loggedHover) {
                target.dataset.loggedHover = 'true';
                setTimeout(() => target.dataset.loggedHover = '', 1000);

                const rect = target.getBoundingClientRect();
                const coords = `x:${Math.round(rect.x)}_y:${Math.round(rect.y)}`;
                addLog('UI_HOVER', `ELEM_FOCUS [${coords}]`);
            }
        });

        // --- Simulated Deep System/Network Traffic ---
        const sysEvents = [
            { type: 'NET_OUT', msg: 'POST /api/v1/telemetry [200 OK] 14ms' },
            { type: 'WASM_OP', msg: 'Heap resize: 64MB -> 128MB (Alloc)' },
            { type: 'TLS_HS', msg: 'Cipher: TLS_AES_256_GCM_SHA384' },
            { type: 'EDGE_RT', msg: 'Rerouting traffic -> nod_us_east_4' },
            { type: 'V8_OPT', msg: 'JIT Recompilation (TurboFan) triggered' },
            { type: 'SEC_AUD', msg: 'XSS Filter: Clean output verified' },
            { type: 'IDLE_GC', msg: 'Minor GC collection: 1.2MB freed' },
            { type: 'CRDT_UP', msg: 'Vector Clock Sync: {t: 167882}' },
            { type: 'GPU_ACC', msg: 'Compositor layer promoted to texture' },
            { type: 'SOCK_IO', msg: 'Frame received: op_code=0x2 (BIN)' }
        ];

        setInterval(() => {
            if (Math.random() > 0.5) {
                const event = sysEvents[Math.floor(Math.random() * sysEvents.length)];
                addLog(event.type, event.msg);
            }
        }, 2500);

        // Initial connection log
        addLog('SYS_BOOT', 'Kernel loaded. PID: 4920');
        addLog('NET_INIT', 'Uplink established [10Gbps]');
    }

    initSysMonitor();

    // --- Client Reconnaissance ---
    function runRecon() {
        const grid = document.getElementById('recon-grid');
        if (!grid) return;

        const data = {};

        // 1. Basic Navigator
        data['User Agent'] = navigator.userAgent.substring(0, 30) + '...';
        data['Platform'] = navigator.platform;
        data['Cores (Logical)'] = navigator.hardwareConcurrency || 'Unknown';
        data['Memory (RAM)'] = navigator.deviceMemory ? `~${navigator.deviceMemory} GB` : 'Hidden';
        data['Language'] = navigator.language;
        data['Cookies Enabled'] = navigator.cookieEnabled;

        // 2. Screen / Window
        data['Screen Res'] = `${window.screen.width}x${window.screen.height}`;
        data['Pixel Depth'] = `${window.screen.pixelDepth}-bit`;
        data['Window Size'] = `${window.innerWidth}x${window.innerHeight}`;
        data['Timezone'] = Intl.DateTimeFormat().resolvedOptions().timeZone;

        // 3. Network Information (if available)
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (conn) {
            data['Net Type'] = conn.effectiveType;
            data['Downlink'] = `${conn.downlink} Mbps`;
            data['RTT'] = `${conn.rtt} ms`;
            data['Save Data'] = conn.saveData ? 'On' : 'Off';
        }

        // 4. WebGL Renderer (GPU Fingerprint)
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (gl) {
                const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
                if (debugInfo) {
                    data['GPU Vendor'] = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
                    data['GPU Renderer'] = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
                } else {
                    data['GPU'] = 'WebGL Supported (No Debug Info)';
                }
            } else {
                data['GPU'] = 'Not Supported';
            }
        } catch (e) {
            data['GPU'] = 'Error Probing';
        }

        // 5. Battery (Async)
        if (navigator.getBattery) {
            navigator.getBattery().then(battery => {
                const level = Math.round(battery.level * 100) + '%';
                const charging = battery.charging ? 'Charging' : 'Discharging';
                updateReconItem('Battery', `${level} [${charging}]`);
            });
        }

        // Render Initial Data
        Object.entries(data).forEach(([key, val]) => {
            if (key === 'Battery') return; // Handled async
            grid.insertAdjacentHTML('beforeend', `
                <div class="recon-item">
                    <span class="recon-key">${key}</span>
                    <span class="recon-val">${val}</span>
                </div>
            `);
        });

        // Helper for async updates
        function updateReconItem(key, val) {
            grid.insertAdjacentHTML('beforeend', `
                <div class="recon-item">
                    <span class="recon-key">${key}</span>
                    <span class="recon-val">${val}</span>
                </div>
            `);
        }

        // Set Timestamp
        document.getElementById('recon-ts').innerText = 'SCAN COMPLETE // ' + new Date().toLocaleTimeString();
    }

    // Run after a slight delay for dramatic effect
    setTimeout(runRecon, 1000);
});
>>>>>>> 0f444ab90fae0033ab2d055c8c489656155cbe4a

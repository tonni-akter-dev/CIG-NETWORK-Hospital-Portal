// Signature Modal functionality
let sigCanvas = null;
let sigCtx = null;
let sigDrawing = false;

function initStage5() {
    // Initialize signature modal buttons
    const btnAgreeSubmit = document.getElementById('btnAgreeSubmit');
    
    if (btnAgreeSubmit) {
        btnAgreeSubmit.addEventListener('click', function() {
            const agreeMain = document.getElementById('agreeMain');
            const agreeDiscount = document.getElementById('agreeDiscount');
            const agreeMsg = document.getElementById('agreeMsg');
            
            if (!agreeMain || !agreeDiscount) return;
            
            if (!agreeMain.checked || !agreeDiscount.checked) {
                agreeMsg.style.display = 'block';
                agreeMsg.className = 'msg msg-bad';
                agreeMsg.textContent = 'Please accept both checkboxes to continue.';
                setTimeout(() => { agreeMsg.style.display = 'none'; }, 3000);
                return;
            }
            
            // Open signature modal
            openSignatureModal();
        });
    }
    
    // Clear signature button
    document.getElementById('sigClear')?.addEventListener('click', function() {
        if (sigCtx && sigCanvas) {
            sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
        }
    });
    
    // Save signature button
    document.getElementById('sigSave')?.addEventListener('click', function() {
        if (!sigCtx || !sigCanvas) return;
        
        // Check if signature is empty
        const imageData = sigCtx.getImageData(0, 0, sigCanvas.width, sigCanvas.height).data;
        let hasDrawing = false;
        
        // Check if any pixel is drawn
        for (let i = 3; i < imageData.length; i += 64) {
            if (imageData[i] > 0) {
                hasDrawing = true;
                break;
            }
        }
        
        const sigMsg = document.getElementById('sigMsg');
        if (!hasDrawing) {
            sigMsg.style.display = 'block';
            sigMsg.className = 'msg msg-bad';
            sigMsg.textContent = 'Please sign in the box before continuing.';
            setTimeout(() => { sigMsg.style.display = 'none'; }, 3000);
            return;
        }
        
        // Success - close modal and show message
        closeSignatureModal();
        
        const agreeMsg = document.getElementById('agreeMsg');
        agreeMsg.style.display = 'block';
        agreeMsg.className = 'msg msg-ok';
        agreeMsg.textContent = 'Agreement signed successfully!';
        setTimeout(() => { agreeMsg.style.display = 'none'; }, 3000);
    });
    
    // Close button
    document.getElementById('sigClose')?.addEventListener('click', closeSignatureModal);
}

function initSignatureCanvas() {
    sigCanvas = document.getElementById('sigCanvas');
    if (!sigCanvas) return;
    
    // Set canvas dimensions based on container
    const container = sigCanvas.parentElement;
    const rect = container.getBoundingClientRect();
    sigCanvas.width = rect.width;
    sigCanvas.height = 260;
    
    sigCtx = sigCanvas.getContext('2d');
    sigCtx.lineWidth = 2.2;
    sigCtx.lineCap = 'round';
    sigCtx.lineJoin = 'round';
    sigCtx.strokeStyle = '#0b1f4b';
    
    // Clear canvas
    sigCtx.clearRect(0, 0, sigCanvas.width, 260);
    
    // Mouse events
    sigCanvas.addEventListener('mousedown', startDrawing);
    sigCanvas.addEventListener('mousemove', draw);
    sigCanvas.addEventListener('mouseup', stopDrawing);
    sigCanvas.addEventListener('mouseleave', stopDrawing);
    
    // Touch events for mobile
    sigCanvas.addEventListener('touchstart', startDrawingTouch, { passive: false });
    sigCanvas.addEventListener('touchmove', drawTouch, { passive: false });
    sigCanvas.addEventListener('touchend', stopDrawing);
    sigCanvas.addEventListener('touchcancel', stopDrawing);
}

function getCoordinates(e) {
    if (!sigCanvas) return { x: 0, y: 0 };
    
    const rect = sigCanvas.getBoundingClientRect();
    const scaleX = sigCanvas.width / rect.width;
    const scaleY = sigCanvas.height / rect.height;
    
    let clientX, clientY;
    
    if (e.touches) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }
    
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;
    
    // Constrain to canvas boundaries
    return { 
        x: Math.max(0, Math.min(sigCanvas.width, x)), 
        y: Math.max(0, Math.min(sigCanvas.height, y)) 
    };
}

function startDrawing(e) {
    e.preventDefault();
    sigDrawing = true;
    const coords = getCoordinates(e);
    if (sigCtx) {
        sigCtx.beginPath();
        sigCtx.moveTo(coords.x, coords.y);
    }
}

function startDrawingTouch(e) {
    e.preventDefault();
    sigDrawing = true;
    const coords = getCoordinates(e);
    if (sigCtx) {
        sigCtx.beginPath();
        sigCtx.moveTo(coords.x, coords.y);
    }
}

function draw(e) {
    if (!sigDrawing || !sigCtx) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    sigCtx.lineTo(coords.x, coords.y);
    sigCtx.stroke();
}

function drawTouch(e) {
    if (!sigDrawing || !sigCtx) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    sigCtx.lineTo(coords.x, coords.y);
    sigCtx.stroke();
}

function stopDrawing() {
    sigDrawing = false;
}

function openSignatureModal() {
    const modal = document.getElementById('sigBackdrop');
    if (modal) {
        modal.style.display = 'flex';
        setTimeout(() => {
            initSignatureCanvas();
        }, 100);
    }
}

function closeSignatureModal() {
    const modal = document.getElementById('sigBackdrop');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Click outside modal to close
document.addEventListener('click', function(e) {
    const modal = document.getElementById('sigBackdrop');
    if (modal && modal.style.display === 'flex') {
        if (e.target === modal) {
            closeSignatureModal();
        }
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    const modal = document.getElementById('sigBackdrop');
    if (modal && modal.style.display === 'flex') {
        initSignatureCanvas();
    }
});
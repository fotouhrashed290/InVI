// Store question values for 7 parameters
let questionValues = {
    1: { value: 3 }, // Sampling
    2: { value: 3 }, // Transportation
    3: { value: 3 }, // Storage
    4: { value: 3 }, // Sample Preparation
    5: { value: 3 }, // Analysis
    6: { value: 3 }, // Waste Disposal
    7: { value: 3 }  // Assessment
};

let lastShownBar = null;

document.addEventListener("DOMContentLoaded", function () {
    const efactorInput = document.getElementById('efactorInput');
    if (efactorInput) {
        efactorInput.addEventListener('input', updateEfactorCircle);
    }
    
    // Initialize all layers to hidden
    for (let i = 1; i <= 7; i++) {
        if (i <= 6) {
            showLayer(`g${i}`, false);
            showLayer(`gg${i}`, false);
            showLayer(`ggg${i}`, false);
            showLayer(`y${i}`, false);
            showLayer(`yy${i}`, false);
            showLayer(`yyy${i}`, false);
            showLayer(`r${i}`, false);
            showLayer(`rr${i}`, false);
            showLayer(`b${i}`, false);
        } else {
            showLayer('g7', false);
            showLayer('gg7', false);
            showLayer('ggg7', false);
            showLayer('y7', false);
            showLayer('yy7', false);
            showLayer('yyy7', false);
            showLayer('r7', false);
            showLayer('rr7', false);
            showLayer('b7', false);
        }
    }
});

function updateEfactorCircle() {
    const efactorValue = document.getElementById('efactorInput').value;
    const efactorCircle = document.getElementById('efactorCircle');
    efactorCircle.textContent = efactorValue;

    if (efactorValue && efactorValue !== '') {
        efactorCircle.classList.remove('hidden');
    } else {
        efactorCircle.classList.add('hidden');
    }
}

function showLayer(layerName, isVisible) {
    const layer = document.querySelector('.' + layerName);
    if (layer) {
        if (isVisible) {
            layer.style.visibility = 'visible';
            layer.style.opacity = 1;
        } else {
            layer.style.visibility = 'hidden';
            layer.style.opacity = 0;
        }
        layer.setAttribute('data-visible', isVisible ? 'true' : 'false');
    }
}

// Global function called from HTML select onchange
window.handleQuestionChange = function(parameter, value) {
    const intValue = parseInt(value, 10);
    questionValues[parameter].value = intValue;
    
    // Update the visual for this parameter
    updateParameterVisuals(parameter);
    
    // Update total points
    displayTotalPoints();
};

function updateParameterVisuals(parameter) {
    const score = questionValues[parameter].value;
    
    // Hide all layers for this parameter first
    if (parameter <= 6) {
        showLayer(`g${parameter}`, false);
        showLayer(`gg${parameter}`, false);
        showLayer(`ggg${parameter}`, false);
        showLayer(`y${parameter}`, false);
        showLayer(`yy${parameter}`, false);
        showLayer(`yyy${parameter}`, false);
        showLayer(`r${parameter}`, false);
        showLayer(`rr${parameter}`, false);
        showLayer(`b${parameter}`, false);
    } else {
        showLayer('g7', false);
        showLayer('gg7', false);
        showLayer('ggg7', false);
        showLayer('y7', false);
        showLayer('yy7', false);
        showLayer('yyy7', false);
        showLayer('r7', false);
        showLayer('rr7', false);
        showLayer('b7', false);
    }
    
    // Show the correct layer based on score with the specified mapping:
    // Black (b): 0 points (not applicable)
    // Red (rr, r): 4 and 3 points
    // Yellow (yyy, yy, y): 7, 6, 5 points
    // Green (ggg, gg, g): 10, 9, 8 points
    
    if (score >= 0) {
        if (score === 10) {
            // 10 points -> Green (ggg)
            showLayer(parameter <= 6 ? `ggg${parameter}` : 'ggg7', true);
        } else if (score === 9) {
            // 9 points -> Green (gg)
            showLayer(parameter <= 6 ? `gg${parameter}` : 'gg7', true);
        } else if (score === 8) {
            // 8 points -> Green (g)
            showLayer(parameter <= 6 ? `g${parameter}` : 'g7', true);
        } else if (score === 7) {
            // 7 points -> Yellow (yyy)
            showLayer(parameter <= 6 ? `yyy${parameter}` : 'yyy7', true);
        } else if (score === 6) {
            // 6 points -> Yellow (yy)
            showLayer(parameter <= 6 ? `yy${parameter}` : 'yy7', true);
        } else if (score === 5) {
            // 5 points -> Yellow (y)
            showLayer(parameter <= 6 ? `y${parameter}` : 'y7', true);
        } else if (score === 4) {
            // 4 points -> Red (rr)
            showLayer(parameter <= 6 ? `rr${parameter}` : 'rr7', true);
        } else if (score === 3) {
            // 3 points -> Red (r)
            showLayer(parameter <= 6 ? `r${parameter}` : 'r7', true);
        } else if (score === 0) {
            // 0 points -> Black (b)
            showLayer(parameter <= 6 ? `b${parameter}` : 'b7', true);
        }
        // Note: scores 1 and 2 are not represented in this mapping
    }
}

function displayTotalPoints() {
    let totalWeightedScore = 0;
    let maxPossibleWeighted = 0;
    
    // Stage weights based on the table
    const stageWeights = {
        1: 4, // Sampling
        2: 2, // Transportation
        3: 2, // Storage
        4: 5, // Sample Preparation
        5: 5, // Analysis
        6: 3, // Waste Disposal
        7: 3  // Assessment
    };
    
    // Calculate total weighted score and dynamic maximum from all 7 parameters
    for (let i = 1; i <= 7; i++) {
        const score = questionValues[i].value;
        const weight = stageWeights[i];
        
        if (score >= 0) {
            // Add weighted score to total
            totalWeightedScore += score * weight;
            
            // Each parameter can contribute up to 10 points max times its weight
            // But if it's "Not Applicable" (score 0 with black layer), 
            // we don't add to maxPossible
            if (score > 0) {
                maxPossibleWeighted += 10 * weight;
            }
            // If score is 0 (Not Applicable), we skip adding to maxPossibleWeighted
            // This effectively removes this parameter from the denominator
        }
    }
    
    // Calculate percentage (avoid division by zero)
    let percentage = 0;
    if (maxPossibleWeighted > 0) {
        percentage = Math.round((totalWeightedScore / maxPossibleWeighted) * 100);
    }
    
    // Update the circle with percentage
    const circle = document.getElementById('pointsCircle');
    if (circle) {
        circle.textContent = percentage + '%';
    }
    
    // Update bar image based on percentage
    updateBarImage(percentage);
}

function updateBarImage(percentage) {
    const barMapping = {
        0: '.bar_0',
        2: '.bar_2',
        5: '.bar_5',
        7: '.bar_7',
        9: '.bar_9',
        11: '.bar_11',
        14: '.bar_14',
        17: '.bar_17',
        20: '.bar_20',
        23: '.bar_23',
        26: '.bar_26',
        29: '.bar_29',
        32: '.bar_32',
        35: '.bar_35',
        38: '.bar_38',
        41: '.bar_41',
        44: '.bar_44',
        47: '.bar_47',
        50: '.bar_50',
        53: '.bar_53',
        56: '.bar_56',
        59: '.bar_59',
        62: '.bar_62',
        65: '.bar_65',
        68: '.bar_68',
        70: '.bar_70',
        73: '.bar_73',
        75: '.bar_75',
        78: '.bar_78',
        81: '.bar_81',
        84: '.bar_84',
        87: '.bar_87',
        90: '.bar_90',
        93: '.bar_93',
        96: '.bar_96',
        98: '.bar_98',
        100: '.bar_100'
    };
    
    if (lastShownBar) {
        const lastBar = document.querySelector(lastShownBar);
        if (lastBar) {
            lastBar.style.visibility = 'hidden';
        }
    }
    
    // Find closest bar value to the percentage
    const currentBarKey = Object.keys(barMapping).reduce((prev, curr) => {
        return Math.abs(curr - percentage) < Math.abs(prev - percentage) ? curr : prev;
    });
    
    const currentBarSelector = barMapping[currentBarKey];
    if (currentBarSelector) {
        const currentBar = document.querySelector(currentBarSelector);
        if (currentBar) {
            currentBar.style.visibility = 'visible';
            lastShownBar = currentBarSelector;
        }
    }
}

function printPage() {
    window.print();
}

async function exportFrameAsPDF() {
    const frameElement = document.getElementById("resultFrame");
    if (!frameElement) {
        alert("Right pane not found.");
        return;
    }
    
    try {
        const canvas = await html2canvas(frameElement, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff',
            allowTaint: false,
            logging: false
        });
        
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pageWidth - 20;
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        const yOffset = (pageHeight - pdfHeight) / 2;
        
        pdf.addImage(imgData, 'PNG', 10, yOffset, pdfWidth, pdfHeight);
        pdf.save("InVI-assessment.pdf");
    } catch (error) {
        console.error("PDF generation error:", error);
        alert("Error generating PDF. Please try again.");
    }
}

window.printRightFrame = async function() {
    const frame = document.querySelector('.frame');
    if (!frame) {
        alert("Frame not found.");
        return;
    }
    
    const solventName = document.getElementById('solventName')?.value || 'Unnamed Solvent';
    const percentage = document.getElementById('pointsCircle').textContent;
    
    // Create a deep clone of the frame for printing
    const frameClone = frame.cloneNode(true);
    
    // Ensure all layers maintain their visibility state
    for (let i = 1; i <= 7; i++) {
        if (i <= 6) {
            const layerTypes = ['g', 'gg', 'ggg', 'y', 'yy', 'yyy', 'r', 'rr', 'b'];
            layerTypes.forEach(type => {
                const original = document.querySelector(`.${type}${i}`).style.visibility;
                if (frameClone.querySelector(`.${type}${i}`)) {
                    frameClone.querySelector(`.${type}${i}`).style.visibility = original;
                }
            });
        } else {
            const layerTypes = ['g7', 'gg7', 'ggg7', 'y7', 'yy7', 'yyy7', 'r7', 'rr7', 'b7'];
            layerTypes.forEach(type => {
                const original = document.querySelector(`.${type}`).style.visibility;
                if (frameClone.querySelector(`.${type}`)) {
                    frameClone.querySelector(`.${type}`).style.visibility = original;
                }
            });
        }
    }
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>InVI Assessment Result</title>
            <style>
                @page {
                    margin: 0;
                    size: auto;
                }
                body {
                    margin: 0;
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    background: #ffffff;
                    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
                }
                .frame {
                    position: relative;
                    width: 600px;
                    height: 600px;
                    margin: 20px auto;
                    background: #ffffff;
                }
                .layer {
                    position: absolute;
                    width: 90%;
                    max-width: 550px;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    opacity: 1;
                    pointer-events: none;
                    z-index: 5;
                    object-fit: contain;
                }
                .base-image {
                    position: absolute;
                    width: 90%;
                    max-width: 550px;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 10;
                    pointer-events: none;
                    opacity: 1;
                    object-fit: contain;
                }
                .circle {
                    position: absolute;
                    bottom: 29%;
                    right: 45.5%;
                    width: 65px;
                    height: 65px;
                    background: #f0c45a;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #0b1f2c;
                    font-weight: bold;
                    font-size: 1.9rem;
                    z-index: 20;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                    border: 3px solid white;
                }
                .efactor-circle {
                    right: 25%;
                    background: #6fc2b0;
                }
                .info {
                    color: #333333;
                    text-align: center;
                    margin-top: 20px;
                }
                .solvent-name {
                    font-size: 1.5em;
                    color: #0b4f6c;
                    font-weight: bold;
                }
                .total-score {
                    font-size: 2em;
                    font-weight: bold;
                    color: #f0c45a;
                }
            </style>
        </head>
        <body>
            ${frameClone.outerHTML}
            <div class="info">
                <div class="solvent-name">Solvent: ${solventName}</div>
                <div class="total-score">Score: ${percentage}</div>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    
    printWindow.onload = () => {
        printWindow.focus();
        printWindow.print();
    };
};

// Initialize on page load
window.onload = function() {
    // Ensure all layers are hidden initially
    for (let i = 1; i <= 7; i++) {
        if (i <= 6) {
            showLayer(`g${i}`, false);
            showLayer(`gg${i}`, false);
            showLayer(`ggg${i}`, false);
            showLayer(`y${i}`, false);
            showLayer(`yy${i}`, false);
            showLayer(`yyy${i}`, false);
            showLayer(`r${i}`, false);
            showLayer(`rr${i}`, false);
            showLayer(`b${i}`, false);
        } else {
            showLayer('g7', false);
            showLayer('gg7', false);
            showLayer('ggg7', false);
            showLayer('y7', false);
            showLayer('yy7', false);
            showLayer('yyy7', false);
            showLayer('r7', false);
            showLayer('rr7', false);
            showLayer('b7', false);
        }
    }
};
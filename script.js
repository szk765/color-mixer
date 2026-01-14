document.addEventListener('DOMContentLoaded', () => {
    // Top-level State
    const state = {
        r: 100, // Initial aesthetically pleasing color
        g: 100,
        b: 255
    };

    // DOM Elements
    const els = {
        previewSection: document.getElementById('preview-section'),
        hexValue: document.getElementById('hex-value'),
        rgbValue: document.getElementById('rgb-value'),
        r: {
            slider: document.getElementById('red-slider'),
            input: document.getElementById('red-input')
        },
        g: {
            slider: document.getElementById('green-slider'),
            input: document.getElementById('green-input')
        },
        b: {
            slider: document.getElementById('blue-slider'),
            input: document.getElementById('blue-input')
        }
    };

    /**
     * Updates the UI based on the current state.
     * Updates preview color, text codes, and input values if they differ.
     */
    function updateUI(skipInputId = null) {
        // 1. Update Preview Background
        const rgbString = `rgb(${state.r}, ${state.g}, ${state.b})`;
        const hexString = rgbToHex(state.r, state.g, state.b);
        
        els.previewSection.style.backgroundColor = rgbString;
        
        // 2. Update Text Codes
        els.hexValue.textContent = hexString;
        els.rgbValue.textContent = rgbString;

        // 3. Update Inputs (Sync slider & number)
        // We skip the element that triggered the change to avoid cursor jumping or fighting
        ['r', 'g', 'b'].forEach(channel => {
            const val = state[channel];
            
            // Slider
            if (els[channel].slider.id !== skipInputId) {
                els[channel].slider.value = val;
            }
            
            // Number Input
            if (els[channel].input.id !== skipInputId) {
                els[channel].input.value = val;
            }
        });
    }

    /**
     * Converts RGB values to Hex string (e.g., #FF00FF)
     */
    function rgbToHex(r, g, b) {
        const toHex = (c) => {
            const hex = c.toString(16).toUpperCase();
            return hex.length === 1 ? '0' + hex : hex;
        };
        return '#' + toHex(r) + toHex(g) + toHex(b);
    }

    /**
     * Validates and clamps input value between 0 and 255
     */
    function validateValue(val) {
        let num = parseInt(val, 10);
        if (isNaN(num)) return 0;
        return Math.max(0, Math.min(255, num));
    }

    /**
     * Handling Input Events
     */
    function handleInput(channel, value, sourceId) {
        const cleanValue = validateValue(value);
        state[channel] = cleanValue;
        updateUI(sourceId);
    }

    // Attach Listeners
    ['r', 'g', 'b'].forEach(channel => {
        // Slider Input
        els[channel].slider.addEventListener('input', (e) => {
            handleInput(channel, e.target.value, e.target.id);
        });

        // Text Input
        els[channel].input.addEventListener('input', (e) => {
             // For text input, we might want to allow intermediate states (like delete all) 
             // but 'change' is too slow. Let's just clamp on input for now or handle empty.
             if (e.target.value === '') return; // Let user type
             handleInput(channel, e.target.value, e.target.id);
        });

        // Blur event for text input to ensure valid final state (e.g. if user left it empty)
        els[channel].input.addEventListener('blur', (e) => {
            handleInput(channel, e.target.value, null); // Force full sync
        });
    });

    // Initial Render
    updateUI();
});

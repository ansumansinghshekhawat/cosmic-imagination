/*
 * main.js
 * Interactive scripts for Pure Imagination landing page
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- TICKET REGISTER MODAL ---
  const modalOverlay = document.getElementById('ticketModal');
  const openModalButtons = document.querySelectorAll('.btn-get-tickets');
  const closeModalButton = document.getElementById('closeModal');
  const ticketForm = document.getElementById('ticketForm');

  const toggleModal = (show = true) => {
    if (show) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent scrolling
    } else {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
      
      // Reset form if submitted
      setTimeout(() => {
        ticketForm.style.display = 'block';
        const successMessage = document.getElementById('successMessage');
        if (successMessage) successMessage.remove();
        ticketForm.reset();
      }, 300);
    }
  };

  openModalButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleModal(true);
    });
  });

  closeModalButton.addEventListener('click', () => toggleModal(false));

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      toggleModal(false);
    }
  });

  // Handle Form Submission with Retro Animation
  ticketForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('ticketName').value;
    const email = document.getElementById('ticketEmail').value;
    
    if (!name || !email) return;

    // Transition form out
    ticketForm.style.display = 'none';

    // Create success markup
    const successDiv = document.createElement('div');
    successDiv.id = 'successMessage';
    successDiv.style.textAlign = 'center';
    successDiv.style.animation = 'float 3s ease-in-out infinite';
    successDiv.innerHTML = `
      <div style="font-size: 5rem; margin-bottom: 1rem;">✨🌈🎫🌈✨</div>
      <h3 style="font-family: var(--font-bubble); font-size: 2.5rem; color: var(--text-dark); margin-bottom: 1rem; text-shadow: 2px 2px 0px var(--retro-orange);">You're Registered!</h3>
      <p style="font-weight: 600; font-size: 1.1rem; color: #444; margin-bottom: 1.5rem;">Woohoo, ${name}! Your golden ticket has been sent to <strong>${email}</strong>.</p>
      <div style="padding: 12px; background-color: var(--retro-mint); border: 3px solid var(--text-dark); border-radius: 12px; font-weight: 800; font-size: 0.95rem; text-transform: uppercase; box-shadow: 0px 4px 0px var(--text-dark);">
        See you in Columbus, GA!
      </div>
    `;
    
    ticketForm.parentNode.appendChild(successDiv);
  });


  // --- BECOME A SPEAKER MODAL INTERACTION ---
  const becomeSpeakerBtn = document.querySelector('.btn-become-speaker');
  if (becomeSpeakerBtn) {
    becomeSpeakerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // We'll reuse the ticket modal but dynamically customize it for Speaker application!
      const modalTitle = modalOverlay.querySelector('.modal-title');
      const modalDesc = modalOverlay.querySelector('.modal-desc');
      const ticketForm = document.getElementById('ticketForm');
      const nameLabel = modalOverlay.querySelector('label[for="ticketName"]');
      const emailLabel = modalOverlay.querySelector('label[for="ticketEmail"]');
      const submitBtn = modalOverlay.querySelector('.btn-submit-form');
      
      // Swap content
      modalTitle.textContent = "Become a Speaker";
      modalTitle.style.textShadow = "2px 2px 0px var(--retro-pink)";
      modalDesc.textContent = "Share your imagination with our community. Submit your talk proposal below!";
      nameLabel.innerHTML = 'Speaker Name <span style="color: var(--retro-pink)">*</span>';
      emailLabel.innerHTML = 'Email Address <span style="color: var(--retro-pink)">*</span>';
      
      // Let's add a dynamic Topic field if it doesn't exist
      let topicField = document.getElementById('speakerTopicGroup');
      if (!topicField) {
        topicField = document.createElement('div');
        topicField.id = 'speakerTopicGroup';
        topicField.className = 'form-group';
        topicField.innerHTML = `
          <label for="speakerTopic">Proposed Talk Topic <span style="color: var(--retro-pink)">*</span></label>
          <input type="text" id="speakerTopic" class="form-input" placeholder="e.g. Vector Wizards & Psychedelic Gradients" required>
        `;
        // Insert before submit button
        ticketForm.insertBefore(topicField, submitBtn);
      } else {
        topicField.style.display = 'block';
      }
      
      submitBtn.textContent = "Submit Proposal";
      
      // Change submit handler for speakers
      const newSubmitHandler = (e) => {
        e.preventDefault();
        const name = document.getElementById('ticketName').value;
        const topic = document.getElementById('speakerTopic').value;
        
        ticketForm.style.display = 'none';
        
        const successDiv = document.createElement('div');
        successDiv.id = 'successMessage';
        successDiv.style.textAlign = 'center';
        successDiv.style.animation = 'float 3s ease-in-out infinite';
        successDiv.innerHTML = `
          <div style="font-size: 5rem; margin-bottom: 1rem;">🎤🌟💡🌟🎤</div>
          <h3 style="font-family: var(--font-bubble); font-size: 2.2rem; color: var(--text-dark); margin-bottom: 1rem; text-shadow: 2px 2px 0px var(--retro-lavender);">Proposal Received!</h3>
          <p style="font-weight: 600; font-size: 1.1rem; color: #444; margin-bottom: 1.5rem;">Awesome, ${name}! Your proposal for <strong>"${topic}"</strong> is in the queue.</p>
          <div style="padding: 12px; background-color: var(--retro-orange); border: 3px solid var(--text-dark); border-radius: 12px; font-weight: 800; font-size: 0.95rem; text-transform: uppercase; box-shadow: 0px 4px 0px var(--text-dark);">
            Our team will reach out soon!
          </div>
        `;
        ticketForm.parentNode.appendChild(successDiv);
        
        // Cleanup the custom field and handler when closing
        const cleanUpSpeakerForm = () => {
          setTimeout(() => {
            if (topicField) topicField.remove();
            modalTitle.textContent = "Get Your Ticket";
            modalTitle.style.textShadow = "2px 2px 0px var(--retro-yellow)";
            modalDesc.textContent = "Fill out this form and unlock your golden access to Pure Imagination!";
            nameLabel.innerHTML = 'Your Full Name <span style="color: var(--retro-pink)">*</span>';
            emailLabel.innerHTML = 'Email Address <span style="color: var(--retro-pink)">*</span>';
            submitBtn.textContent = "Register & Get Ticket";
            ticketForm.removeEventListener('submit', newSubmitHandler);
          }, 300);
        };
        
        closeModalButton.addEventListener('click', cleanUpSpeakerForm, { once: true });
        modalOverlay.addEventListener('click', (e) => {
          if (e.target === modalOverlay) cleanUpSpeakerForm();
        }, { once: true });
      };
      
      // Override submit temporarily
      ticketForm.onsubmit = newSubmitHandler;
      
      toggleModal(true);
    });
  }


  // --- EASTER EGG: INTERACTIVE PIPELINE CONTROL PANEL ---
  const controlPanelButton = document.getElementById('panelTrigger');
  const flowingPipes = document.querySelectorAll('.flowing-fluid');
  const controlPanelStatusLight = document.getElementById('panelLight');
  
  if (controlPanelButton) {
    const liquidColors = [
      '#E59BB2', // retro-pink
      '#F3A26B', // retro-orange
      '#F7C04A', // retro-yellow
      '#94D8B6', // retro-mint
      '#8F94D2', // retro-lavender
      '#57A9E2'  // retro-blue
    ];
    let currentColorIndex = 0;
    let currentSpeed = 2; // seconds

    controlPanelButton.addEventListener('click', () => {
      // Rotate Color
      currentColorIndex = (currentColorIndex + 1) % liquidColors.length;
      const nextColor = liquidColors[currentColorIndex];
      
      // Speed cycle (faster flow speeds)
      currentSpeed = currentSpeed === 2 ? 1 : currentSpeed === 1 ? 0.5 : 2;
      
      // Update fluids stroke color and speed
      flowingPipes.forEach(pipe => {
        pipe.style.stroke = nextColor;
        pipe.style.animationDuration = `${currentSpeed}s`;
      });
      
      // Flash indicator light color to match
      if (controlPanelStatusLight) {
        controlPanelStatusLight.style.fill = nextColor;
        controlPanelStatusLight.style.filter = `drop-shadow(0px 0px 8px ${nextColor})`;
      }
      
      // Interactive scale pop on control panel itself to show it was clicked
      const controlPanelGroup = document.getElementById('controlPanel');
      if (controlPanelGroup) {
        controlPanelGroup.style.transform = 'scale(1.05)';
        controlPanelGroup.style.transformOrigin = '275px 330px'; // center of control panel
        setTimeout(() => {
          controlPanelGroup.style.transform = '';
        }, 150);
      }
      
      // Log simple console easter egg
      console.log(`🌈 [Pure Imagination Factory] Color toggled to ${nextColor}! Fluid flow speed set to ${currentSpeed}s!`);
    });
  }

  // --- INTERACTIVE BEAKERS ON CONVEYOR BELT ---
  const potions = document.querySelectorAll('.conveyor-potion');
  potions.forEach(potion => {
    potion.addEventListener('mouseenter', () => {
      potion.style.transform = 'translateY(-12px) rotate(4deg)';
      potion.style.cursor = 'pointer';
      potion.style.transition = 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      
      // Make bubbles boil faster!
      const bubbles = potion.querySelectorAll('.potion-bubble');
      bubbles.forEach(b => {
        b.style.animationDuration = '1s';
      });
    });
    
    potion.addEventListener('mouseleave', () => {
      potion.style.transform = '';
      const bubbles = potion.querySelectorAll('.potion-bubble');
      bubbles.forEach(b => {
        b.style.animationDuration = '';
      });
    });
  });
});

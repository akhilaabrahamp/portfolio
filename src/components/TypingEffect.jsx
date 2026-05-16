import React, { useState, useEffect } from 'react';

const TypingEffect = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = [
      'Full Stack Developer',
      'Flutter Developer',
      'React Developer',
      'Django Developer',
      'Frontend Developer',
      'Backend Developer'
    ];

    const currentRole = roles[currentRoleIndex];
    const typingSpeed = 80;
    const deletingSpeed = 40;
    const pauseDuration = 1000;

    let timeout;

    if (!isDeleting && displayedText === currentRole) {
      // Pause before deleting
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayedText === '') {
      // Move to next role
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      // Type or delete character
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? prev.slice(0, -1)
            : currentRole.slice(0, prev.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <div className="text-2xl md:text-3xl text-gray-300 mb-6 flex items-center justify-center">
      <span>{displayedText}</span>
      <span className="w-[2px] h-8 bg-[#00a8e8] ml-1 animate-pulse"></span>
    </div>
  );
};

export default TypingEffect;

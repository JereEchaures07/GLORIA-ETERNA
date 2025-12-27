import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-nosotrosfundacion',
  templateUrl: './nosotrosfundacion.component.html',
  styleUrls: ['./nosotrosfundacion.component.css']
})
export class NosotrosfundacionComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Animación de aparición al hacer scroll
    const sections = document.querySelectorAll('.fade-section');
    const showOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;
      sections.forEach(section => {
        const boxTop = section.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
          section.classList.add('show');
        } else {
          section.classList.remove('show');
        }
      });
    };
    window.addEventListener('scroll', showOnScroll);
    showOnScroll();
  }
}

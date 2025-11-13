import { Component, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header implements AfterViewInit {
  ngAfterViewInit(): void {
    const navbar = document.querySelector('.head .navbar');
    const menu = document.querySelector('#menu');
    if (navbar && menu) {
      menu.addEventListener('click', () => navbar.classList.toggle('active'));
      window.addEventListener('scroll', () => navbar.classList.remove('active'));
    }

    // Active link highlighting
    const links = Array.from(document.querySelectorAll('.head .navbar a')) as HTMLAnchorElement[];
    const targets: { id: string; el: Element }[] = [];
    links.forEach((a) => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        const id = href.substring(1);
        const el = document.getElementById(id);
        if (el) targets.push({ id, el });
      }
    });
    if (targets.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const id = entry.target.id;
            const matching = links.find((l) => l.getAttribute('href') === `#${id}`);
            if (!matching) return;
            if (entry.isIntersecting) {
              links.forEach((l) => l.classList.remove('active'));
              matching.classList.add('active');
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
      );
      targets.forEach((t) => io.observe(t.el));
    }
  }
}

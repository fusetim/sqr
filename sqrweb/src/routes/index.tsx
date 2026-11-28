import { Title } from '@solidjs/meta';
import logo from '../logo.svg';

export default function Home() {
  return (
    <main>
      <Title>sqr - 2D Code generator</Title>
      <img src={logo} class="logo" alt="Solid logo" />
      <h1>Hello there!</h1>
      <p>
        <strong>sqr</strong> is currently under construction!
      </p>
      <p>
        In the meantime, you might want to take a look at <a
          href="https://v2.solidjs.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          SolidJS 2
        </a>.
      </p>
    </main>
  );
}

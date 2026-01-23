import { Card } from './components/Card';
import { CardsContainer } from './styles/cards.styles';

export default function CardsPage() {
  return (
    <main>
      <h1>4 Card Layout</h1>

      <CardsContainer>
        <Card />
        <Card />
        <Card />
      </CardsContainer>
    </main>
  );
}

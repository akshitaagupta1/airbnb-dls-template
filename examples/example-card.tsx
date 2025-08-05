import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function ExampleCard() {
  return (
    <Card>
      <h2 className="text-xl font-bold mb-2">Airbnb-style Card</h2>
      <p className="mb-4">This is an example card styled in Airbnb's design language.</p>
      <Button variant="primary">Book Now</Button>
    </Card>
  );
}

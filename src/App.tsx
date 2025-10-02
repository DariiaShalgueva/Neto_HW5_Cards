import React from 'react';
import './App.css';
import { Card } from './components/Card/Card';
import { CardImage } from './components/Card/CardImage';
import { CardBody } from './components/Card/CardBody';
import { CardFooter } from './components/Card/CardFooter';

function App() {
  return (
    <div className="container mt-5">

      <Card className="mb-4">
        <CardImage src="https://via.placeholder.com/300x200?text=Image+cap" />
        <CardBody>
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Officia qui dolor natus fuga possimus suscipit cum non earum hic. Ipsam, vel. 
          </p>
        </CardBody>
        <CardFooter>
          <button className="btn btn-primary">Go somewhere</button>
        </CardFooter>
      </Card>

      <Card className="mb-4">
        <CardBody>
          <h5 className="card-title"> title </h5>
          <p className="card-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati esse consequatur, voluptates unde delectus voluptatem!
          </p>
        </CardBody>
        <CardFooter>
          <button className="btn btn-primary">Go somewhere</button>
        </CardFooter>
      </Card>

      <Card className="mb-4 border-success">
        <CardBody>
          <h5 className="card-title text-success">Custom Content</h5>
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
            <li>Item 3</li>
          </ul>
        </CardBody>
        <CardFooter>
          <button className="btn btn-success"> Action</button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default App;
import * as d3 from 'd3';
import { part1 } from './index';


async function getInputBrowser() {
  // Adjust the year and day as needed when copying this template
  // Example: /inputs/2020-01-input.txt
  const year = '2026';
  const day = '06';
  const res = await fetch(`/inputs/${year}-${day}-input.txt`);
  return res.text();
}

function context2d(width: number, height: number, dpi = window.devicePixelRatio) {
  const canvas = document.createElement('canvas');
  canvas.width = width * dpi;
  canvas.height = height * dpi;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const context = canvas.getContext('2d')!;
  context.scale(dpi, dpi);
  return context;
}

async function visualize() {
  // Use getInputBrowser() in browser, getInput() in Node if needed
  const input = typeof window !== 'undefined' ? await getInputBrowser() : await getInput();

  const data = part1(input)
  console.log(data);
  
  // TODO: Parse input and visualize with D3

  const height = 5000
  const width = height

  const links = data.links.map(d => Object.create(d));
  const nodes = data.nodes.map(d => Object.create(d));

  console.log(nodes)
  
  const simulation = d3.forceSimulation(nodes)
      .force("charge", d3.forceManyBody().strength(-30))
      .force("link", d3.forceLink(links).id((d: any) => d.id).strength(1).distance(40).iterations(10))
      .on("tick", ticked);
    
      
  const context = context2d(width, height);
  document.querySelector('#viz')!.appendChild(context.canvas);

  function ticked() {
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(width / 2, height / 2);
    context.beginPath();
    for (const d of links) {
      context.moveTo(d.source.x, d.source.y);
      context.lineTo(d.target.x, d.target.y);
    }
    context.strokeStyle = "#aaa";
    context.stroke();
    context.beginPath();
    for (const d of nodes) {
      context.moveTo(d.x + 3, d.y);
      context.font = "30px 'Inconsolata', sans-serif";
      context.fillText(String(d.id), d.x, d.y)
      context.arc(d.x, d.y, 10, 0, 2 * Math.PI);
    }
    context.fill();
    context.strokeStyle = "#fff";
    context.stroke();
    context.restore();
  }
  
}







visualize();

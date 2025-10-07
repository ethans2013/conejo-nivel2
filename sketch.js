//Constantes para escribir menos de la biblioteca de Matter
const Engine = Matter.Engine;
const Render = Matter.Render;
const World = Matter.World;
const Bodies = Matter.Bodies;
const Constraint = Matter.Constraint;
const Body = Matter.Body;
const Composites = Matter.Composites;
const Composite = Matter.Composite;

//variables de matter que no pueden cambiar su valor
let engine;
let world;

// variables normales
var ground;
var rope1, rope2, rope3, fruta, fruta_const1, fruta_const2, fruta_const3 ;
var bgimg,sandia,conejoimg, conejo, boton1, boton2, boton3;
var parpadeo,comiendo,triste;
var cancion, sonidotriste, sonidocortar, sonidocomer;
var botonmute;

function preload(){
  sandia = loadImage ("melon.png");
  bgimg = loadImage ("background.png");
  conejoimg = loadImage ("Rabbit-01.png");
  parpadeo = loadAnimation("blink_1.png","blink_2.png","blink_3.png"  );
  comiendo = loadAnimation("eat_0.png","eat_1.png","eat_2.png","eat_3.png","eat_4.png");
  triste = loadAnimation("sad_1.png","sad_2.png","sad_3.png");
  
  cancion = loadSound("sound1.mp3");
 sonidotriste = loadSound("sad.wav");
 sonidocortar = loadSound("rope_cut.mp3");
 sonidocomer = loadSound("eating_sound.mp3");

  parpadeo.playing = true;
  triste.playing = true;
  comiendo.playing = true;

  triste.looping = false;
  comiendo.looping = false;
  
}

function setup() {
  createCanvas(500,700);
  frameRate(80);
  engine = Engine.create();
  world = engine.world;

  cancion.play();
  cancion.setVolume(0.1);

  parpadeo.frameDelay = 20;
  comiendo.frameDelay = 20;
  triste.frameDelay = 20;

  boton1 = createImg("cut_btn.png");
  boton1.position(20,30);
  boton1.size(50,50);
  boton1.mouseClicked(drop1);

  boton2 = createImg("cut_btn.png");
  boton2.position(330,35);
  boton2.size(60,60);
  boton2.mouseClicked(drop2);

  boton3 = createImg("cut_btn.png");
  boton3.position(360,200);
  boton3.size(60,60);
  boton3.mouseClicked(drop3);

  //aqui nos quedamos
  rope1 = new Rope(8,{x:40,y:30});
  rope2 = new Rope(7,{x:370,y:40});
  rope3 = new Rope(4,{x:400,y:225});

  botonmute = createImg("mute.png");
  botonmute.position(450,20);
  botonmute.size(50,50);
  botonmute.mouseClicked(mute);

  conejo = createSprite(250,630,100,100);
  conejo.scale = 0.2;

  conejo.addAnimation("parpadeo", parpadeo);
  conejo.addAnimation("comiendo", comiendo);
  conejo.addAnimation("triste", triste);
  conejo.changeAnimation("parpadeo") ;

  ground = new Ground(200,690,600,20);

  fruta = Bodies.circle(300,300,20);
  Composite.add(rope1.body,fruta);

  fruta_const1 = new Link(rope1,fruta)
  fruta_const2 = new Link(rope2,fruta)
  fruta_const3 = new Link(rope3,fruta)

  rectMode(CENTER);
  ellipseMode(RADIUS);
  textSize(50)
  imageMode(CENTER);
  
}

function draw() 
{
  background(51);
  image(bgimg,0,0,1000,1500);

  if(fruta!=null){
    image(sandia,fruta.position.x,fruta.position.y,70,70);
  }

  ground.show();
  rope1.show();
  rope2.show(); 
  rope3.show();

  Engine.update(engine);

  if (collide(fruta,conejo)==true){
    conejo.changeAnimation("comiendo");
    sonidocomer.play();
  }
  
  if(fruta!=null && fruta.position.y>=650){
    conejo.changeAnimation("triste");
    cancion.stop();
    sonidotriste.play();
    fruta = null;
  }
  

 drawSprites();
   
}

function drop1(){
  sonidocortar.play();
  rope1.break();
  fruta_const1.detach();
  fruta_const1 = null;
}
function drop2(){
  sonidocortar.play();
  rope2.break();
  fruta_const2.detach();
  fruta_const2 = null;
}
function drop3(){
  sonidocortar.play();
  rope3.break();
  fruta_const3.detach();
  fruta_const3 = null;
}



function collide(body, sprite){
  if (body!=null){
     var distancia = dist(body.position.x,body.position.y,sprite.position.x,sprite.position.y)
     if(distancia<=80){
      World.remove(engine.world, fruta);
      fruta=null
      return true;
     }
  }else{
    return false;
  }

}

function mute(){
  if(cancion.isPlaying()){
    cancion.stop();
  }
  else{
    cancion.play();
  }
}
import Phaser from 'phaser';
import './style.css';
import { VIEW } from './game/base.js';
import { DreamVillage } from './scenes/DreamVillage.js';
import { WhisperingWoods } from './scenes/WhisperingWoods.js';
import { SecretGarden } from './scenes/SecretGarden.js';
import { BirthdaySurprise } from './scenes/BirthdaySurprise.js';
document.querySelector('#app').innerHTML=`<main class="game-page"><h1>LOVE QUEST</h1><p class="tagline">A Little Adventure Made With Love</p><div id="game-container"></div><p class="instructions">Laptop: WASD / arrow keys to move, E atau Space untuk interaksi. HP: gunakan tombol arah dan A.</p></main>`;
new Phaser.Game({type:Phaser.AUTO,width:VIEW.width,height:VIEW.height,parent:'game-container',physics:{default:'arcade',arcade:{debug:false}},scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[DreamVillage,WhisperingWoods,SecretGarden,BirthdaySurprise]});
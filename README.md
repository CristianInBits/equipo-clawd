# Equipo

<p align="center">
  <img src="imagenes/clawds/clawd-coding.svg" width="84" alt="Clawd programador">
  <img src="imagenes/clawds/clawd-chef.svg" width="84" alt="Clawd cocinero">
  <img src="imagenes/clawds/clawd-astronaut.svg" width="84" alt="Clawd astronauta">
  <img src="imagenes/clawds/clawd-medico.svg" width="84" alt="Clawd médico">
  <img src="imagenes/clawds/clawd-pirate.svg" width="84" alt="Clawd pirata">
  <img src="imagenes/clawds/clawd-working-wizard.svg" width="84" alt="Clawd mago">
  <img src="imagenes/clawds/clawd-cientifico.svg" width="84" alt="Clawd científico">
</p>

Mod de Claude Code que abre un panel al lado del chat. Cada agente de la sesión aparece en él como un Clawd vestido de una profesión al azar, con su tarea, su tiempo y sus tokens.

Es un proyecto de la comunidad, sin relación con Anthropic. Clawd es la mascota de Claude. El sistema de mods de Claude Code está en pruebas y puede cambiar entre versiones.

<p align="center">
  <img src="imagenes/panel.png" width="425" alt="El panel Equipo durante la demo, con cuatro agentes de mentira: uno trabajando, vestido de su profesión y con su botón STOP, uno mareado porque ha fallado, uno celebrando porque ha terminado y uno dormido porque lo han parado; junto a cada nombre, su tiempo del color de su estado y sus tokens, y arriba a la izquierda, los botones «🔊 sonido» y «🧹 terminados»">
  <br>
  <img src="imagenes/pie.png" width="427" alt="El pie del panel, con barras de píxeles: el límite de uso de 5 horas al 41 %, el semanal al 78 %, el contexto al 54 % y a la caché le quedan 59 minutos">
  <br>
  <img src="imagenes/resumen.png" width="213" alt="La forma resumida del panel durante la demo: cuatro Clawds trabajando y, debajo, «4 trabajando · 0:08»">
</p>

## ✨ Qué hace

- Cada agente sale con su Clawd, su tarea, su tipo, su modelo, su esfuerzo, su tiempo y sus tokens. El mismo Clawd aparece junto a la fila del chat donde se lanzó, y los agentes de un workflow se agrupan bajo su nombre.
- 🎄 Durante un evento, todos los agentes salen con sus disfraces. Ahora es Navidad, hasta el 6 de enero de 2027, con once disfraces: Papá Noel, reno, elfo, árbol, regalo, nieve, pastor, lotero, Nochevieja, uvas y Rey Mago. Al día siguiente vuelven solas las profesiones de siempre, aunque no actualices el mod.
- «STOP» para un agente que trabaja, y «STOP workflow» para un workflow entero. «🧹 terminados» quita del panel los que ya han acabado.
- Al pie, con barras que pasan de verde a ámbar y a rojo, están tus límites de uso, los que tenga tu plan, cuánto ocupa la conversación en el contexto y cuánto le queda a la caché antes de enfriarse. Con la caché fría, el próximo mensaje vuelve a cargar toda la conversación y gasta más.
- El panel se abre solo cuando arranca un agente. En la app de escritorio, el botón «Clawds», junto al nombre del modelo, lo abre y lo cierra.

## ⌨️ Órdenes

| Orden | Qué hace |
| --- | --- |
| `/equipo` | Abre el panel. |
| `/equipo resumen` | Abre la forma resumida: los Clawds que trabajan, cuántos son y el tiempo del que más lleva, o, si no trabaja nadie, tus límites de uso. La app de escritorio también la enseña al minimizar el panel, en las versiones que pueden hacerlo. |
| `/equipo demo` | Llena el panel con cuatro agentes de mentira durante un minuto, sin gastar tokens. |
| `/equipo sonido` | Activa o desactiva los sonidos en todas tus sesiones, como el botón «🔊 sonido». También `/equipo sonido sí` y `/equipo sonido no`. |

## 🎬 Cómo acaba cada agente

<table>
  <tr>
    <td align="center" width="200"><img src="imagenes/clawds/clawd-celebrating.svg" width="96" alt="Clawd celebrando"><br><b>Termina bien</b><br>Celebra y suena una fanfarria.</td>
    <td align="center" width="200"><img src="imagenes/clawds/clawd-dizzy.svg" width="96" alt="Clawd mareado, con los ojos en X y estrellas dando vueltas sobre la cabeza"><br><b>Falla</b><br>Se marea y suena un tintineo.</td>
    <td align="center" width="200"><img src="imagenes/clawds/clawd-sleeping.svg" width="96" alt="Clawd dormido"><br><b>Lo paras</b><br>Se duerme y suena un tintineo.</td>
  </tr>
</table>

En los tres casos sale además un aviso con la profesión del Clawd y su tarea. Los sonidos suenan en Windows y en Mac.

## 📦 Instalación

Elige una de estas tres formas. No hace falta cuenta de GitHub.

**En la app de escritorio:** pulsa el botón + junto al cuadro de texto, después **Plugins**, **Add marketplace** con `CristianInBits/equipo-clawd`, y luego **Add plugin**.

**En una sesión de Claude Code en la terminal:**

```
/plugin install equipo-clawd --marketplace CristianInBits/equipo-clawd
```

**En una terminal normal**, como PowerShell en Windows o Terminal en Mac:

```
claude plugin install equipo-clawd --marketplace CristianInBits/equipo-clawd
```

En la terminal, responde `y` a `Add marketplace?` y elige el ámbito de usuario con Enter.

## 🔄 Actualizar

En una terminal normal, ejecuta estas dos órdenes, en este orden:

```
claude plugin marketplace update equipo-clawd
claude plugin update equipo-clawd@equipo-clawd
```

Después escribe `/reload-plugins` en una sesión abierta, o abre una sesión nueva.

## 🎭 Las profesiones

<details>
<summary>Ver las 43 profesiones y los disfraces de los eventos</summary>

<table>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-coding.svg" width="72" alt="Clawd programador"><br>Programador</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-typing.svg" width="72" alt="Clawd escritor"><br>Escritor</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-reviewing.svg" width="72" alt="Clawd revisor"><br>Revisor</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-debugger.svg" width="72" alt="Clawd cazabugs"><br>Cazabugs</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-testing.svg" width="72" alt="Clawd tester"><br>Tester</td>
    <td align="center"><img src="imagenes/clawds/clawd-detective.svg" width="72" alt="Clawd detective"><br>Detective</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-chef.svg" width="72" alt="Clawd cocinero"><br>Cocinero</td>
    <td align="center"><img src="imagenes/clawds/clawd-running.svg" width="72" alt="Clawd deportista"><br>Deportista</td>
    <td align="center"><img src="imagenes/clawds/clawd-lifting.svg" width="72" alt="Clawd forzudo"><br>Forzudo</td>
    <td align="center"><img src="imagenes/clawds/clawd-swimming.svg" width="72" alt="Clawd nadador"><br>Nadador</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-meeting.svg" width="72" alt="Clawd empresario"><br>Empresario</td>
    <td align="center"><img src="imagenes/clawds/clawd-money.svg" width="72" alt="Clawd banquero"><br>Banquero</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-working-firefighting.svg" width="72" alt="Clawd bombero"><br>Bombero</td>
    <td align="center"><img src="imagenes/clawds/clawd-painting.svg" width="72" alt="Clawd pintor"><br>Pintor</td>
    <td align="center"><img src="imagenes/clawds/clawd-camping.svg" width="72" alt="Clawd explorador"><br>Explorador</td>
    <td align="center"><img src="imagenes/clawds/clawd-telescope.svg" width="72" alt="Clawd astrónomo"><br>Astrónomo</td>
    <td align="center"><img src="imagenes/clawds/clawd-climbing.svg" width="72" alt="Clawd escalador"><br>Escalador</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-building.svg" width="72" alt="Clawd arquitecto"><br>Arquitecto</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-astronaut.svg" width="72" alt="Clawd astronauta"><br>Astronauta</td>
    <td align="center"><img src="imagenes/clawds/clawd-ninja.svg" width="72" alt="Clawd ninja"><br>Ninja</td>
    <td align="center"><img src="imagenes/clawds/clawd-pirate.svg" width="72" alt="Clawd pirata"><br>Pirata</td>
    <td align="center"><img src="imagenes/clawds/clawd-superhero.svg" width="72" alt="Clawd superhéroe"><br>Superhéroe</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-wizard.svg" width="72" alt="Clawd mago"><br>Mago</td>
    <td align="center"><img src="imagenes/clawds/clawd-dj.svg" width="72" alt="Clawd DJ"><br>DJ</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-photography.svg" width="72" alt="Clawd fotógrafo"><br>Fotógrafo</td>
    <td align="center"><img src="imagenes/clawds/clawd-gardening.svg" width="72" alt="Clawd jardinero"><br>Jardinero</td>
    <td align="center"><img src="imagenes/clawds/clawd-drumming.svg" width="72" alt="Clawd batería"><br>Batería</td>
    <td align="center"><img src="imagenes/clawds/clawd-fishing.svg" width="72" alt="Clawd pescador"><br>Pescador</td>
    <td align="center"><img src="imagenes/clawds/clawd-surfing.svg" width="72" alt="Clawd surfista"><br>Surfista</td>
    <td align="center"><img src="imagenes/clawds/clawd-skateboard.svg" width="72" alt="Clawd skater"><br>Skater</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-podcast.svg" width="72" alt="Clawd locutor"><br>Locutor</td>
    <td align="center"><img src="imagenes/clawds/clawd-king.svg" width="72" alt="Clawd rey"><br>Rey</td>
    <td align="center"><img src="imagenes/clawds/clawd-medico.svg" width="72" alt="Clawd médico"><br>Médico</td>
    <td align="center"><img src="imagenes/clawds/clawd-cientifico.svg" width="72" alt="Clawd científico"><br>Científico</td>
    <td align="center"><img src="imagenes/clawds/clawd-mail.svg" width="72" alt="Clawd cartero"><br>Cartero</td>
    <td align="center"><img src="imagenes/clawds/clawd-shipping.svg" width="72" alt="Clawd repartidor"><br>Repartidor</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-driving.svg" width="72" alt="Clawd conductor"><br>Conductor</td>
    <td align="center"><img src="imagenes/clawds/clawd-reading.svg" width="72" alt="Clawd bibliotecario"><br>Bibliotecario</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-tool-calling.svg" width="72" alt="Clawd mecánico"><br>Mecánico</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-sweeping.svg" width="72" alt="Clawd barrendero"><br>Barrendero</td>
    <td align="center"><img src="imagenes/clawds/clawd-idea.svg" width="72" alt="Clawd inventor"><br>Inventor</td>
    <td align="center"><img src="imagenes/clawds/clawd-working-juggling.svg" width="72" alt="Clawd malabarista"><br>Malabarista</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-working-rubber-duck.svg" width="72" alt="Clawd depurador, con un patito de goma"><br>Depurador</td>
  </tr>
</table>

<p><b>🎄 Navidad</b>, el evento de ahora, hasta el 6 de enero de 2027</p>

<table>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-christmas.svg" width="72" alt="Clawd vestido de Papá Noel"><br>Papá Noel</td>
    <td align="center"><img src="imagenes/clawds/clawd-reno.svg" width="72" alt="Clawd vestido de reno, con cornamenta y la nariz roja"><br>Reno</td>
    <td align="center"><img src="imagenes/clawds/clawd-elfo.svg" width="72" alt="Clawd vestido de elfo, con gorro verde y cascabel"><br>Elfo</td>
    <td align="center"><img src="imagenes/clawds/clawd-arbol.svg" width="72" alt="Clawd junto a un árbol de Navidad con luces"><br>Árbol</td>
    <td align="center"><img src="imagenes/clawds/clawd-gift.svg" width="72" alt="Clawd con un regalo"><br>Regalo</td>
    <td align="center"><img src="imagenes/clawds/clawd-snow.svg" width="72" alt="Clawd con gorro y bufanda en la nieve"><br>Nieve</td>
  </tr>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-pastor.svg" width="72" alt="Clawd vestido de pastor, con cayado y un corderito"><br>Pastor</td>
    <td align="center"><img src="imagenes/clawds/clawd-lotero.svg" width="72" alt="Clawd cantando la lotería, con el bombo y una bola"><br>Lotero</td>
    <td align="center"><img src="imagenes/clawds/clawd-new-year.svg" width="72" alt="Clawd con gorro de fiesta y confeti"><br>Nochevieja</td>
    <td align="center"><img src="imagenes/clawds/clawd-uvas.svg" width="72" alt="Clawd con las uvas y un reloj que da las doce"><br>Uvas</td>
    <td align="center"><img src="imagenes/clawds/clawd-rey-mago.svg" width="72" alt="Clawd vestido de Rey Mago, con turbante y un cofre"><br>Rey Mago</td>
  </tr>
</table>

<p><b>🎃 Halloween</b>, para otro año</p>

<table>
  <tr>
    <td align="center"><img src="imagenes/clawds/clawd-halloween.svg" width="72" alt="Clawd con una calabaza en la cabeza"><br>Calabaza</td>
  </tr>
</table>

</details>

Los dibujos son de [clawd-pet](https://github.com/abderrahimghazali/clawd-pet), de Abderrahim GHAZALI, con licencia MIT (`LICENSE-clawd-pet.txt`), salvo el médico, el científico y siete de los navideños (reno, elfo, árbol, pastor, lotero, uvas y Rey Mago), que se dibujaron para este mod.

## 📄 Licencia

El código, los sonidos y los dibujos hechos para este mod tienen licencia MIT: ver `LICENSE`.

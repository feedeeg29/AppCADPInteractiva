import type { Ejercicio } from "../types";

const G = "Parciales de práctica";

/** Parciales inventados con la misma lógica que los reales (6 a 10) */
export const simulacros2: Ejercicio[] = [
  {
    grupo: G, ref: "Simulacro 6", titulo: "Autoevaluaciones por turno",
    enunciado: `La cátedra de una materia de primer año necesita procesar los resultados de las autoevaluaciones. De cada alumno se lee: número de legajo, apellido, turno de práctica (1..4) y las notas de las 6 autoevaluaciones (de 0 a 10). La lectura finaliza con el legajo 0, que no debe procesarse.
Se pide:
a) Leer y almacenar la información en una estructura ordenada por número de legajo.
b) Una vez almacenada, informar:
1. Para cada alumno, su legajo, el promedio de sus notas y si está en condiciones de rendir (obtuvo al menos 4 en 4 o más autoevaluaciones).
2. El turno con mayor porcentaje de alumnos en condiciones de rendir.
c) COMPLETO: Implementar un módulo que reciba un legajo y elimine a ese alumno de la estructura (puede no existir). Aprovechar que la estructura está ordenada.`,
    pista: "Cada alumno guarda sus 6 notas en un vector dentro del registro. Al recorrer la lista, analizás el vector de cada alumno. Para (2) necesitás dos vectores [1..4]: alumnos por turno y aprobados por turno. En (c), como está ordenada, dejás de buscar en cuanto pasás el legajo.",
    sol: `program Autoevaluaciones;
const
  CANT_NOTAS = 6;
  NOTA_MIN = 4;
  CANT_MIN = 4;
type
  str30 = string[30];
  rangoTurno = 1..4;
  vNotas = array [1..CANT_NOTAS] of integer;
  alumno = record
    legajo : longint;
    apellido : str30;
    turno : rangoTurno;
    notas : vNotas;
  end;
  lista = ^nodo;
  nodo = record
    dato : alumno;
    sig : lista;
  end;
  vTurnos = array [rangoTurno] of integer;

procedure leerAlumno(var a : alumno);
var i : integer;
begin
  readln(a.legajo);
  if (a.legajo <> 0) then begin
    readln(a.apellido);
    readln(a.turno);
    for i := 1 to CANT_NOTAS do read(a.notas[i]);
    readln;
  end;
end;

procedure insertarPorLegajo(var L : lista; a : alumno);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := a;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.legajo < a.legajo) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue else ant^.sig := nue;
  nue^.sig := act;
end;

procedure cargarAlumnos(var L : lista);             { a }
var a : alumno;
begin
  L := nil;
  leerAlumno(a);
  while (a.legajo <> 0) do begin
    insertarPorLegajo(L, a);
    leerAlumno(a);
  end;
end;

procedure analizar(v : vNotas; var promedio : real; var puedeRendir : boolean);
var i, suma, aprobadas : integer;
begin
  suma := 0;
  aprobadas := 0;
  for i := 1 to CANT_NOTAS do begin
    suma := suma + v[i];
    if (v[i] >= NOTA_MIN) then aprobadas := aprobadas + 1;
  end;
  promedio := suma / CANT_NOTAS;
  puedeRendir := aprobadas >= CANT_MIN;
end;

procedure informar(L : lista);                      { b }
var
  total, aprob : vTurnos;
  t, tMax : rangoTurno;
  promedio, pct, pctMax : real;
  puede : boolean;
begin
  for t := 1 to 4 do begin
    total[t] := 0;
    aprob[t] := 0;
  end;
  writeln('1) Alumnos:');
  while (L <> nil) do begin
    analizar(L^.dato.notas, promedio, puede);
    write('   ', L^.dato.legajo, ' promedio ', promedio:0:2);
    if puede then writeln(' - puede rendir') else writeln(' - no puede rendir');
    total[L^.dato.turno] := total[L^.dato.turno] + 1;
    if puede then aprob[L^.dato.turno] := aprob[L^.dato.turno] + 1;
    L := L^.sig;
  end;
  pctMax := -1;
  tMax := 1;
  for t := 1 to 4 do
    if (total[t] > 0) then begin
      pct := aprob[t] / total[t] * 100;
      if (pct > pctMax) then begin
        pctMax := pct;
        tMax := t;
      end;
    end;
  writeln('2) Turno con mayor porcentaje en condiciones: ', tMax, ' (', pctMax:0:2, '%)');
end;

{ c) la lista está ordenada: se deja de buscar al pasar el legajo }
procedure eliminar(var L : lista; legajo : longint; var ok : boolean);
var ant, act : lista;
begin
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.legajo < legajo) do begin
    ant := act;
    act := act^.sig;
  end;
  ok := (act <> nil) and (act^.dato.legajo = legajo);
  if ok then begin
    if (act = L) then L := L^.sig
    else ant^.sig := act^.sig;
    dispose(act);
  end;
end;

var
  L : lista;
  legajo : longint;
  ok : boolean;
begin
  cargarAlumnos(L);
  informar(L);
  write('Legajo a eliminar: ');
  readln(legajo);
  eliminar(L, legajo, ok);
  if ok then writeln('c) Alumno eliminado') else writeln('c) No existe ese legajo');
end.`,
    entrada: "20345\nPerez\n2\n7 8 3 9 6 5\n18720\nGomez\n1\n2 4 3 5 1 0\n21003\nDiaz\n2\n4 4 4 2 1 6\n19011\nRuiz\n1\n10 9 8 7 6 5\n0\n21003",
  },
  {
    grupo: G, ref: "Simulacro 7", titulo: "Aeropuerto: demoras por aerolínea",
    enunciado: `El aeropuerto de Ezeiza dispone de una estructura con la información de los vuelos que partieron el último fin de semana. De cada vuelo se conoce: nombre de la aerolínea, número de vuelo, destino, minutos de demora y cantidad de pasajeros. La estructura se encuentra ordenada por nombre de aerolínea.
Se pide:
a) Informar, para cada aerolínea, la cantidad de vuelos y la demora promedio.
b) Informar los números de los dos vuelos que transportaron más pasajeros.
c) COMPLETO: Generar una nueva estructura con los vuelos que se demoraron más de 60 minutos, ordenada por demora de mayor a menor, e imprimirla.
Nota: la estructura disponible debe recorrerse una sola vez.`,
    pista: "La lista está ordenada por un string: el corte de control funciona igual que con números (comparás la aerolínea actual con la del nodo). En el mismo recorrido actualizás los dos máximos de pasajeros e insertás en la lista nueva los vuelos con demora > 60.",
    sol: `program Aeropuerto;
type
  str30 = string[30];
  vuelo = record
    aerolinea : str30;
    numero : integer;
    destino : str30;
    demora, pasajeros : integer;
  end;
  lista = ^nodo;
  nodo = record
    dato : vuelo;
    sig : lista;
  end;

{ ---- se dispone: la lista ordenada por aerolínea. Lee la aerolínea,
       "número demora pasajeros" y el destino, hasta la aerolínea 'fin' ---- }
procedure cargarLista(var L : lista);
var
  v : vuelo;
  nue, ult : lista;
begin
  L := nil;
  ult := nil;
  readln(v.aerolinea);
  while (v.aerolinea <> 'fin') do begin
    readln(v.numero, v.demora, v.pasajeros);
    readln(v.destino);
    new(nue);
    nue^.dato := v;
    nue^.sig := nil;
    if (L = nil) then L := nue else ult^.sig := nue;
    ult := nue;
    readln(v.aerolinea);
  end;
end;

{ de mayor a menor demora }
procedure insertarPorDemora(var L : lista; v : vuelo);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := v;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.demora >= v.demora) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue else ant^.sig := nue;
  nue^.sig := act;
end;

procedure procesar(L : lista; var demorados : lista);
var
  aeroAct : str30;
  cant, max1, max2, nro1, nro2 : integer;
  suma : longint;
begin
  demorados := nil;
  max1 := -1; max2 := -1; nro1 := 0; nro2 := 0;
  writeln('a) Demoras por aerolínea:');
  while (L <> nil) do begin
    aeroAct := L^.dato.aerolinea;
    cant := 0;
    suma := 0;
    while (L <> nil) and (L^.dato.aerolinea = aeroAct) do begin
      cant := cant + 1;
      suma := suma + L^.dato.demora;
      if (L^.dato.pasajeros > max1) then begin                        { b }
        max2 := max1; nro2 := nro1;
        max1 := L^.dato.pasajeros; nro1 := L^.dato.numero;
      end
      else if (L^.dato.pasajeros > max2) then begin
        max2 := L^.dato.pasajeros; nro2 := L^.dato.numero;
      end;
      if (L^.dato.demora > 60) then insertarPorDemora(demorados, L^.dato);   { c }
      L := L^.sig;
    end;
    writeln('   ', aeroAct, ': ', cant, ' vuelos, demora promedio ', suma / cant:0:1, ' min');
  end;
  writeln('b) Vuelos con más pasajeros: ', nro1, ' y ', nro2);
end;

procedure imprimir(L : lista);
begin
  writeln('c) Vuelos con más de 60 minutos de demora:');
  while (L <> nil) do begin
    writeln('   ', L^.dato.aerolinea, ' ', L^.dato.numero, ' a ', L^.dato.destino, ': ', L^.dato.demora, ' min');
    L := L^.sig;
  end;
end;

var
  L, demorados : lista;
begin
  cargarLista(L);
  procesar(L, demorados);
  imprimir(demorados);
end.`,
    entrada: "Aerolineas Argentinas\n1302 15 180\nMadrid\nAerolineas Argentinas\n1150 90 160\nMiami\nFlybondi\n5010 70 189\nBariloche\nFlybondi\n5022 0 175\nIguazu\nLATAM\n8001 120 210\nSantiago\nfin",
  },
  {
    grupo: G, ref: "Simulacro 8", titulo: "Mayorista: control de stock",
    enunciado: `Un supermercado mayorista clasifica sus productos en 10 rubros y dispone de una tabla con el nombre de cada rubro (1..10). Realizar un programa que:
a) Lea y almacene la información de los productos. De cada producto se lee: código, descripción, rubro (1..10), stock actual, stock mínimo y precio. La lectura finaliza con el código -1, que no debe procesarse.
b) Una vez almacenada la información, informar:
1. Para cada rubro, su nombre y la cantidad de productos con stock por debajo del mínimo.
2. La descripción del producto más caro cuyo código está compuesto solamente por dígitos pares.
c) COMPLETO: Implementar un módulo que reciba un rubro y un porcentaje, y aumente en ese porcentaje el precio de todos los productos de ese rubro. Invocarlo con valores leídos por teclado e informar los productos actualizados.`,
    pista: "Los nombres de los rubros son un vector [1..10] de strings (se dispone). Los productos van en una lista. (b) es un recorrido con un vector contador [1..10] y un máximo con condición. En (c) el módulo modifica los nodos: aunque la lista se pase por valor, los nodos son los mismos.",
    sol: `program Mayorista;
const
  CANT_RUBROS = 10;
type
  str30 = string[30];
  rangoRubro = 1..CANT_RUBROS;
  vNombres = array [rangoRubro] of str30;
  vCant = array [rangoRubro] of integer;
  producto = record
    codigo : integer;
    descripcion : str30;
    rubro : rangoRubro;
    stock, stockMin : integer;
    precio : real;
  end;
  lista = ^nodo;
  nodo = record
    dato : producto;
    sig : lista;
  end;

{ ---- se dispone: el nombre de cada rubro ---- }
procedure cargarRubros(var v : vNombres);
var r : rangoRubro;
begin
  for r := 1 to CANT_RUBROS do readln(v[r]);
end;

procedure leerProducto(var p : producto);
begin
  readln(p.codigo);
  if (p.codigo <> -1) then begin
    readln(p.descripcion);
    readln(p.rubro, p.stock, p.stockMin);
    readln(p.precio);
  end;
end;

procedure cargarProductos(var L : lista);           { a }
var
  p : producto;
  nue : lista;
begin
  L := nil;
  leerProducto(p);
  while (p.codigo <> -1) do begin
    new(nue);
    nue^.dato := p;
    nue^.sig := L;
    L := nue;
    leerProducto(p);
  end;
end;

function soloPares(n : integer) : boolean;
var ok : boolean;
begin
  ok := true;
  while (n <> 0) and ok do begin
    if ((n mod 10) mod 2 = 1) then ok := false;
    n := n div 10;
  end;
  soloPares := ok;
end;

procedure informar(L : lista; rubros : vNombres);  { b }
var
  bajos : vCant;
  r : rangoRubro;
  max : real;
  descMax : str30;
begin
  for r := 1 to CANT_RUBROS do bajos[r] := 0;
  max := -1;
  descMax := '';
  while (L <> nil) do begin
    if (L^.dato.stock < L^.dato.stockMin) then
      bajos[L^.dato.rubro] := bajos[L^.dato.rubro] + 1;
    if soloPares(L^.dato.codigo) and (L^.dato.precio > max) then begin
      max := L^.dato.precio;
      descMax := L^.dato.descripcion;
    end;
    L := L^.sig;
  end;
  writeln('1) Productos bajo el stock mínimo por rubro:');
  for r := 1 to CANT_RUBROS do
    writeln('   ', rubros[r], ': ', bajos[r]);
  if (max >= 0) then writeln('2) Más caro con código de dígitos pares: ', descMax)
  else writeln('2) Ningún código tiene solo dígitos pares');
end;

{ c) }
procedure aumentar(L : lista; rubro : rangoRubro; porcentaje : real);
begin
  while (L <> nil) do begin
    if (L^.dato.rubro = rubro) then
      L^.dato.precio := L^.dato.precio * (1 + porcentaje / 100);
    L := L^.sig;
  end;
end;

procedure imprimirRubro(L : lista; rubro : rangoRubro);
begin
  while (L <> nil) do begin
    if (L^.dato.rubro = rubro) then
      writeln('   ', L^.dato.codigo, ' ', L^.dato.descripcion, ': $', L^.dato.precio:0:2);
    L := L^.sig;
  end;
end;

var
  rubros : vNombres;
  L : lista;
  rubro : rangoRubro;
  porcentaje : real;
begin
  cargarRubros(rubros);
  cargarProductos(L);
  informar(L, rubros);
  write('Rubro y porcentaje de aumento: ');
  readln(rubro, porcentaje);
  aumentar(L, rubro, porcentaje);
  writeln('c) Productos del rubro ', rubros[rubro], ' actualizados:');
  imprimirRubro(L, rubro);
end.`,
    entrada: "Almacen\nBebidas\nLimpieza\nPerfumeria\nLacteos\nCongelados\nPanificados\nFiambreria\nVerduleria\nMascotas\n2468\nYerba 1kg\n1 40 50\n3200\n1357\nGaseosa 2l\n2 10 20\n1800\n4006\nLavandina\n3 30 10\n950\n820\nAceite 1.5l\n1 5 12\n4100\n-1\n1 10",
  },
  {
    grupo: G, ref: "Simulacro 9", titulo: "Elecciones del centro de estudiantes",
    enunciado: `La Facultad necesita procesar los resultados de las elecciones del centro de estudiantes, en las que se presentaron 5 agrupaciones. De cada mesa se lee: número de mesa, nombre de la escuela donde funcionó, la cantidad de votos de cada una de las 5 agrupaciones y la cantidad de votos en blanco. La lectura finaliza con el número de mesa 0, que no debe procesarse.
Se pide:
a) Leer y almacenar la información de todas las mesas.
b) Una vez almacenada, informar:
1. El total de votos de cada agrupación y cuál fue la agrupación ganadora.
2. La cantidad de mesas en las que los votos en blanco superaron el 10% de los votos de la mesa.
3. COMPLETO: El nombre de la escuela que reunió más votos en total. Una escuela puede tener varias mesas, y la información no está ordenada por escuela.`,
    pista: "Cada mesa guarda un vector [1..5] con los votos de cada agrupación. Para (3), como la lista no está ordenada por escuela, armá una lista auxiliar de escuelas (nombre y votos): buscás la escuela y, si no está, la agregás. Todo en un solo recorrido.",
    sol: `program EleccionesCentro;
const
  CANT_AGRUP = 5;
type
  str40 = string[40];
  rangoAgrup = 1..CANT_AGRUP;
  vVotos = array [rangoAgrup] of integer;
  vTotales = array [rangoAgrup] of longint;
  mesa = record
    numero : integer;
    escuela : str40;
    votos : vVotos;
    blancos : integer;
  end;
  lista = ^nodo;
  nodo = record
    dato : mesa;
    sig : lista;
  end;
  listaEsc = ^nodoEsc;
  nodoEsc = record
    nombre : str40;
    votos : longint;
    sig : listaEsc;
  end;

procedure leerMesa(var m : mesa);
var a : rangoAgrup;
begin
  readln(m.numero);
  if (m.numero <> 0) then begin
    readln(m.escuela);
    for a := 1 to CANT_AGRUP do read(m.votos[a]);
    readln(m.blancos);
  end;
end;

procedure cargarMesas(var L : lista);               { a }
var
  m : mesa;
  nue : lista;
begin
  L := nil;
  leerMesa(m);
  while (m.numero <> 0) do begin
    new(nue);
    nue^.dato := m;
    nue^.sig := L;
    L := nue;
    leerMesa(m);
  end;
end;

{ suma votos a una escuela; si no está en la lista auxiliar, la agrega }
procedure sumarEscuela(var LE : listaEsc; nombre : str40; votos : longint);
var act : listaEsc;
begin
  act := LE;
  while (act <> nil) and (act^.nombre <> nombre) do
    act := act^.sig;
  if (act = nil) then begin
    new(act);
    act^.nombre := nombre;
    act^.votos := 0;
    act^.sig := LE;
    LE := act;
  end;
  act^.votos := act^.votos + votos;
end;

procedure informar(L : lista);                      { b }
var
  totales : vTotales;
  a, aMax : rangoAgrup;
  votosMesa : longint;
  cantBlancos : integer;
  LE : listaEsc;
  escMax : str40;
  max : longint;
begin
  for a := 1 to CANT_AGRUP do totales[a] := 0;
  cantBlancos := 0;
  LE := nil;
  while (L <> nil) do begin
    votosMesa := L^.dato.blancos;
    for a := 1 to CANT_AGRUP do begin
      totales[a] := totales[a] + L^.dato.votos[a];
      votosMesa := votosMesa + L^.dato.votos[a];
    end;
    if (L^.dato.blancos > votosMesa * 0.1) then cantBlancos := cantBlancos + 1;
    sumarEscuela(LE, L^.dato.escuela, votosMesa);
    L := L^.sig;
  end;
  aMax := 1;
  write('1) Votos por agrupación:');
  for a := 1 to CANT_AGRUP do begin
    write(' ', a, ':', totales[a]);
    if (totales[a] > totales[aMax]) then aMax := a;
  end;
  writeln;
  writeln('   Ganó la agrupación ', aMax);
  writeln('2) Mesas con más del 10% de votos en blanco: ', cantBlancos);
  max := -1;
  escMax := '';
  while (LE <> nil) do begin
    if (LE^.votos > max) then begin
      max := LE^.votos;
      escMax := LE^.nombre;
    end;
    LE := LE^.sig;
  end;
  writeln('3) Escuela con más votos: ', escMax, ' (', max, ')');
end;

var
  L : lista;
begin
  cargarMesas(L);
  informar(L);
end.`,
    entrada: "1\nInformatica\n120 80 45 30 10 15\n2\nIngenieria\n60 90 100 20 5 40\n3\nInformatica\n100 70 50 25 15 12\n4\nExactas\n40 30 20 10 5 30\n0",
  },
  {
    grupo: G, ref: "Simulacro 10", titulo: "Parque de diversiones: pulseras",
    enunciado: `Un parque de diversiones tiene 8 atracciones y dispone de una tabla con el nombre y la altura mínima (en cm) que se exige para subir a cada una. Cada visitante usa una pulsera con un código. Realizar un programa que:
a) Lea y almacene los accesos a las atracciones registrados durante el día. De cada acceso se lee: código de pulsera, código de atracción (1..8), altura del visitante (en cm) y hora del acceso (8..22). La lectura finaliza con la pulsera -1, que no debe procesarse. La información debe quedar almacenada ordenada por código de pulsera.
b) Una vez almacenada, informar:
1. Para cada pulsera, la cantidad de accesos, y la pulsera que más atracciones usó.
2. La hora del día con más accesos.
c) COMPLETO: Implementar un módulo que elimine de la estructura todos los accesos inválidos (el visitante no alcanzaba la altura mínima de la atracción) e informe cuántos se eliminaron.`,
    pista: "Lista insertada ordenada por pulsera, así (b1) es un corte de control. La hora pico sale de un vector contador [8..22]. En (c) hay que recorrer toda la lista eliminando cada nodo inválido: cuando eliminás, avanzás act sin mover ant.",
    sol: `program ParqueDiversiones;
const
  CANT_ATR = 8;
type
  str30 = string[30];
  rangoAtr = 1..CANT_ATR;
  rangoHora = 8..22;
  atraccion = record
    nombre : str30;
    alturaMin : integer;
  end;
  vAtracciones = array [rangoAtr] of atraccion;
  vHoras = array [rangoHora] of integer;
  acceso = record
    pulsera : longint;
    atr : rangoAtr;
    altura : integer;
    hora : rangoHora;
  end;
  lista = ^nodo;
  nodo = record
    dato : acceso;
    sig : lista;
  end;

{ ---- se dispone: nombre y altura mínima de cada atracción ---- }
procedure cargarAtracciones(var v : vAtracciones);
var i : rangoAtr;
begin
  for i := 1 to CANT_ATR do begin
    readln(v[i].nombre);
    readln(v[i].alturaMin);
  end;
end;

procedure leerAcceso(var a : acceso);
begin
  read(a.pulsera);
  if (a.pulsera <> -1) then
    readln(a.atr, a.altura, a.hora)
  else
    readln;
end;

procedure insertarPorPulsera(var L : lista; a : acceso);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := a;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.pulsera <= a.pulsera) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue else ant^.sig := nue;
  nue^.sig := act;
end;

procedure cargarAccesos(var L : lista);             { a }
var a : acceso;
begin
  L := nil;
  leerAcceso(a);
  while (a.pulsera <> -1) do begin
    insertarPorPulsera(L, a);
    leerAcceso(a);
  end;
end;

procedure informar(L : lista);                      { b }
var
  horas : vHoras;
  h, hMax : rangoHora;
  pulAct, pulMax : longint;
  cant, max : integer;
begin
  for h := 8 to 22 do horas[h] := 0;
  max := -1;
  pulMax := 0;
  writeln('1) Accesos por pulsera:');
  while (L <> nil) do begin
    pulAct := L^.dato.pulsera;
    cant := 0;
    while (L <> nil) and (L^.dato.pulsera = pulAct) do begin
      cant := cant + 1;
      horas[L^.dato.hora] := horas[L^.dato.hora] + 1;
      L := L^.sig;
    end;
    writeln('   Pulsera ', pulAct, ': ', cant);
    if (cant > max) then begin
      max := cant;
      pulMax := pulAct;
    end;
  end;
  writeln('   La que más usó: ', pulMax);
  hMax := 8;
  for h := 9 to 22 do
    if (horas[h] > horas[hMax]) then hMax := h;
  writeln('2) Hora con más accesos: ', hMax, ' hs');
end;

{ c) elimina todos los accesos inválidos }
procedure eliminarInvalidos(var L : lista; atr : vAtracciones; var cant : integer);
var ant, act, aux : lista;
begin
  cant := 0;
  ant := nil;
  act := L;
  while (act <> nil) do
    if (act^.dato.altura < atr[act^.dato.atr].alturaMin) then begin
      aux := act;
      if (ant = nil) then L := act^.sig
      else ant^.sig := act^.sig;
      act := act^.sig;
      dispose(aux);
      cant := cant + 1;
    end
    else begin
      ant := act;
      act := act^.sig;
    end;
end;

var
  atr : vAtracciones;
  L : lista;
  cant : integer;
begin
  cargarAtracciones(atr);
  cargarAccesos(L);
  informar(L);
  eliminarInvalidos(L, atr, cant);
  writeln('c) Accesos inválidos eliminados: ', cant);
end.`,
    entrada: "Montana Rusa\n140\nCalesita\n0\nAutitos Chocadores\n120\nVuelta al Mundo\n100\nBarco Pirata\n130\nCaida Libre\n150\nTren Fantasma\n110\nTazas Locas\n90\n501 1 135 15\n320 2 110 11\n501 3 135 15\n320 1 110 16\n777 6 160 15\n501 6 135 17\n-1",
  },
];

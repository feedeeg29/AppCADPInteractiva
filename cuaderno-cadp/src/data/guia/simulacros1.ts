import type { Ejercicio } from "../types";

const G = "Parciales de práctica";

/** Parciales inventados con la misma lógica que los reales (1 a 5) */
export const simulacros1: Ejercicio[] = [
  {
    grupo: G, ref: "Simulacro 1", titulo: "Gimnasio Pulso: inscripciones",
    enunciado: `El gimnasio Pulso ofrece 6 actividades (1: Musculación, 2: Funcional, 3: Spinning, 4: Yoga, 5: Pilates, 6: Boxeo) y dispone de una estructura con el nombre y la cuota mensual de cada actividad.
Realizar un programa que:
a) Lea y almacene las inscripciones del mes. De cada inscripción se lee: DNI del socio, apellido y nombre, edad y código de actividad (1..6). Un socio puede inscribirse en más de una actividad. La lectura finaliza con el DNI 0, que no debe procesarse. La información debe quedar almacenada en el mismo orden en que fue leída.
b) Una vez almacenada la información, informar:
1. El monto total recaudado por cada actividad.
2. Los nombres de las dos actividades con menos inscriptos.
3. La cantidad de inscripciones de socios mayores de 50 años cuyo DNI tiene más dígitos pares que impares.
c) COMPLETO: Implementar un módulo que reciba un DNI y elimine todas las inscripciones de ese socio (puede no tener ninguna). Informar cuántas se eliminaron.`,
    pista: "Actividades: vector [1..6] de registros (se dispone). Inscripciones: lista con agregar atrás. En (b) un solo recorrido con dos vectores [1..6]: recaudación y cantidad. En (c) no cortes al encontrar el primero: seguí recorriendo y, cuando eliminás, avanzá act sin mover ant.",
    sol: `program GimnasioPulso;
const
  CANT_ACT = 6;
type
  str30 = string[30];
  rangoAct = 1..CANT_ACT;
  actividad = record
    nombre : str30;
    cuota : real;
  end;
  vActividades = array [rangoAct] of actividad;
  vReales = array [rangoAct] of real;
  vCant = array [rangoAct] of integer;
  inscripcion = record
    dni : longint;
    apeNom : str30;
    edad : integer;
    act : rangoAct;
  end;
  lista = ^nodo;
  nodo = record
    dato : inscripcion;
    sig : lista;
  end;

{ ---- se dispone: nombre y cuota de cada actividad ---- }
procedure cargarActividades(var v : vActividades);
var i : rangoAct;
begin
  for i := 1 to CANT_ACT do begin
    readln(v[i].nombre);
    readln(v[i].cuota);
  end;
end;

procedure leerInscripcion(var i : inscripcion);
begin
  readln(i.dni);
  if (i.dni <> 0) then begin
    readln(i.apeNom);
    readln(i.edad);
    readln(i.act);
  end;
end;

procedure agregarAtras(var pri, ult : lista; i : inscripcion);
var nue : lista;
begin
  new(nue);
  nue^.dato := i;
  nue^.sig := nil;
  if (pri = nil) then pri := nue else ult^.sig := nue;
  ult := nue;
end;

procedure cargarInscripciones(var L : lista);        { a }
var
  i : inscripcion;
  ult : lista;
begin
  L := nil;
  ult := nil;
  leerInscripcion(i);
  while (i.dni <> 0) do begin
    agregarAtras(L, ult, i);
    leerInscripcion(i);
  end;
end;

function masParesQueImpares(n : longint) : boolean;
var pares, impares : integer;
begin
  pares := 0;
  impares := 0;
  while (n <> 0) do begin
    if ((n mod 10) mod 2 = 0) then pares := pares + 1
    else impares := impares + 1;
    n := n div 10;
  end;
  masParesQueImpares := pares > impares;
end;

procedure informar(L : lista; acts : vActividades);   { b }
var
  recaudado : vReales;
  cant : vCant;
  a : rangoAct;
  min1, min2, a1, a2, cantB3 : integer;
begin
  for a := 1 to CANT_ACT do begin
    recaudado[a] := 0;
    cant[a] := 0;
  end;
  cantB3 := 0;
  while (L <> nil) do begin
    a := L^.dato.act;
    recaudado[a] := recaudado[a] + acts[a].cuota;
    cant[a] := cant[a] + 1;
    if (L^.dato.edad > 50) and masParesQueImpares(L^.dato.dni) then
      cantB3 := cantB3 + 1;
    L := L^.sig;
  end;
  writeln('1) Recaudación por actividad:');
  for a := 1 to CANT_ACT do
    writeln('   ', acts[a].nombre, ': $', recaudado[a]:0:2);
  min1 := maxint; min2 := maxint; a1 := 1; a2 := 1;
  for a := 1 to CANT_ACT do
    if (cant[a] < min1) then begin
      min2 := min1; a2 := a1;
      min1 := cant[a]; a1 := a;
    end
    else if (cant[a] < min2) then begin
      min2 := cant[a]; a2 := a;
    end;
  writeln('2) Actividades con menos inscriptos: ', acts[a1].nombre, ' y ', acts[a2].nombre);
  writeln('3) Mayores de 50 con DNI de más pares que impares: ', cantB3);
end;

{ c) elimina todas las inscripciones del DNI }
procedure eliminarSocio(var L : lista; dni : longint; var cant : integer);
var ant, act, aux : lista;
begin
  cant := 0;
  ant := nil;
  act := L;
  while (act <> nil) do
    if (act^.dato.dni = dni) then begin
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
  acts : vActividades;
  L : lista;
  dni : longint;
  cant : integer;
begin
  cargarActividades(acts);
  cargarInscripciones(L);
  informar(L, acts);
  write('DNI del socio a eliminar: ');
  readln(dni);
  eliminarSocio(L, dni, cant);
  writeln('c) Se eliminaron ', cant, ' inscripciones');
end.`,
    entrada: "Musculacion\n12000\nFuncional\n10000\nSpinning\n9000\nYoga\n8000\nPilates\n11000\nBoxeo\n9500\n24682000\nPerez Ana\n55\n4\n31555777\nGomez Luis\n30\n1\n24682000\nPerez Ana\n55\n5\n40111222\nDiaz Sofia\n22\n1\n28468133\nRuiz Mara\n61\n3\n31555777\nGomez Luis\n30\n6\n0\n24682000",
  },
  {
    grupo: G, ref: "Simulacro 2", titulo: "Concesionaria: ventas por sucursal",
    enunciado: `Una concesionaria con 10 sucursales dispone de una estructura con las ventas de autos del año 2025. De cada venta se conoce: código de sucursal (1..10), patente, marca, precio de venta y mes (1..12). La estructura se encuentra ordenada por código de sucursal.
Se pide:
a) Informar, para cada sucursal, la cantidad de autos vendidos y el monto total recaudado.
b) Generar una nueva estructura con las ventas de la marca "Toyota", ordenada por precio de venta de mayor a menor.
c) COMPLETO: Informar el mes del año con mayor cantidad de ventas.
Nota: la estructura disponible debe recorrerse una sola vez.`,
    pista: "Como la lista está ordenada por sucursal, (a) es un corte de control. En el mismo recorrido: si la marca es Toyota la insertás ordenada (de mayor a menor precio) en la lista nueva, y sumás 1 en un vector [1..12] por mes.",
    sol: `program Concesionaria;
type
  str20 = string[20];
  rangoMes = 1..12;
  venta = record
    sucursal : integer;
    patente, marca : str20;
    precio : real;
    mes : rangoMes;
  end;
  lista = ^nodo;
  nodo = record
    dato : venta;
    sig : lista;
  end;
  vMeses = array [rangoMes] of integer;

{ ---- se dispone: la lista ordenada por sucursal. Lee "sucursal mes
       precio", la patente y la marca, hasta la sucursal -1 ---- }
procedure cargarLista(var L : lista);
var
  v : venta;
  nue, ult : lista;
begin
  L := nil;
  ult := nil;
  read(v.sucursal);
  while (v.sucursal <> -1) do begin
    readln(v.mes, v.precio);
    readln(v.patente);
    readln(v.marca);
    new(nue);
    nue^.dato := v;
    nue^.sig := nil;
    if (L = nil) then L := nue else ult^.sig := nue;
    ult := nue;
    read(v.sucursal);
  end;
end;

{ inserta de mayor a menor precio }
procedure insertarPorPrecio(var L : lista; v : venta);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := v;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.precio >= v.precio) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue else ant^.sig := nue;
  nue^.sig := act;
end;

procedure procesar(L : lista; var toyotas : lista);
var
  meses : vMeses;
  m, mMax : rangoMes;
  sucAct, cant : integer;
  total : real;
begin
  for m := 1 to 12 do meses[m] := 0;
  toyotas := nil;
  writeln('a) Ventas por sucursal:');
  while (L <> nil) do begin
    sucAct := L^.dato.sucursal;
    cant := 0;
    total := 0;
    while (L <> nil) and (L^.dato.sucursal = sucAct) do begin
      cant := cant + 1;
      total := total + L^.dato.precio;
      if (L^.dato.marca = 'Toyota') then insertarPorPrecio(toyotas, L^.dato);   { b }
      meses[L^.dato.mes] := meses[L^.dato.mes] + 1;                           { c }
      L := L^.sig;
    end;
    writeln('   Sucursal ', sucAct, ': ', cant, ' autos, $', total:0:2);
  end;
  mMax := 1;
  for m := 2 to 12 do
    if (meses[m] > meses[mMax]) then mMax := m;
  writeln('c) Mes con más ventas: ', mMax);
end;

procedure imprimir(L : lista);
begin
  writeln('b) Ventas de Toyota (de mayor a menor precio):');
  while (L <> nil) do begin
    writeln('   ', L^.dato.patente, ' $', L^.dato.precio:0:2);
    L := L^.sig;
  end;
end;

var
  L, toyotas : lista;
begin
  cargarLista(L);
  procesar(L, toyotas);
  imprimir(toyotas);
end.`,
    entrada: "1 3 25000000\nAB123CD\nToyota\n1 3 18000000\nAC456EF\nFiat\n4 5 31000000\nAD789GH\nToyota\n4 3 22000000\nAE111II\nFord\n4 11 27500000\nAF222JJ\nToyota\n7 5 15000000\nAG333KK\nRenault\n-1",
  },
  {
    grupo: G, ref: "Simulacro 3", titulo: "Guardia del hospital: triage",
    enunciado: `La guardia de un hospital necesita un programa para organizar la atención de los pacientes según su nivel de urgencia (triage: 1 es el más urgente y 5 el menos urgente). De cada paciente se lee: DNI, apellido, edad, nivel de triage (1..5) y minutos que lleva esperando. La lectura finaliza con el DNI -1, que no debe procesarse.
Se pide:
a) Leer y almacenar los pacientes en una estructura ordenada por nivel de triage (los más urgentes primero). Entre pacientes del mismo nivel se respeta el orden de llegada.
b) Informar, para cada nivel de triage, la cantidad de pacientes y el tiempo de espera promedio.
c) Informar la cantidad de pacientes mayores de 65 años cuyo DNI tiene más dígitos pares que impares.
d) COMPLETO: Implementar un módulo que atienda al próximo paciente: lo quita de la estructura y lo devuelve. Invocarlo desde el programa principal para atender a los 3 próximos pacientes e informar sus apellidos.`,
    pista: "Insertar ordenado por triage avanzando mientras el nivel sea <= al nuevo: así, entre iguales, el nuevo queda último (orden de llegada). Con la lista ordenada, (b) es un corte de control. El próximo a atender es siempre el primero de la lista.",
    sol: `program Guardia;
type
  str30 = string[30];
  rangoTriage = 1..5;
  paciente = record
    dni : longint;
    apellido : str30;
    edad : integer;
    triage : rangoTriage;
    espera : integer;
  end;
  lista = ^nodo;
  nodo = record
    dato : paciente;
    sig : lista;
  end;

procedure leerPaciente(var p : paciente);
begin
  readln(p.dni);
  if (p.dni <> -1) then begin
    readln(p.apellido);
    readln(p.edad);
    readln(p.triage);
    readln(p.espera);
  end;
end;

{ ordenado por triage; entre iguales, el nuevo va al final }
procedure insertarPorTriage(var L : lista; p : paciente);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := p;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.triage <= p.triage) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue else ant^.sig := nue;
  nue^.sig := act;
end;

procedure cargarPacientes(var L : lista);            { a }
var p : paciente;
begin
  L := nil;
  leerPaciente(p);
  while (p.dni <> -1) do begin
    insertarPorTriage(L, p);
    leerPaciente(p);
  end;
end;

function masParesQueImpares(n : longint) : boolean;
var pares, impares : integer;
begin
  pares := 0;
  impares := 0;
  while (n <> 0) do begin
    if ((n mod 10) mod 2 = 0) then pares := pares + 1
    else impares := impares + 1;
    n := n div 10;
  end;
  masParesQueImpares := pares > impares;
end;

procedure informar(L : lista);                       { b y c }
var
  nivel, cant, cantC : integer;
  suma : longint;
begin
  cantC := 0;
  writeln('b) Pacientes por nivel de triage:');
  while (L <> nil) do begin
    nivel := L^.dato.triage;
    cant := 0;
    suma := 0;
    while (L <> nil) and (L^.dato.triage = nivel) do begin
      cant := cant + 1;
      suma := suma + L^.dato.espera;
      if (L^.dato.edad > 65) and masParesQueImpares(L^.dato.dni) then
        cantC := cantC + 1;
      L := L^.sig;
    end;
    writeln('   Nivel ', nivel, ': ', cant, ' pacientes, espera promedio ', suma / cant:0:1, ' min');
  end;
  writeln('c) Mayores de 65 con DNI de más pares que impares: ', cantC);
end;

{ d) precondición: la lista no está vacía }
procedure atender(var L : lista; var p : paciente);
var aux : lista;
begin
  aux := L;
  p := L^.dato;
  L := L^.sig;
  dispose(aux);
end;

var
  L : lista;
  p : paciente;
  i : integer;
begin
  cargarPacientes(L);
  informar(L);
  writeln('d) Próximos pacientes atendidos:');
  i := 0;
  while (L <> nil) and (i < 3) do begin
    atender(L, p);
    i := i + 1;
    writeln('   ', i, '. ', p.apellido, ' (triage ', p.triage, ')');
  end;
end.`,
    entrada: "30111222\nPerez\n40\n3\n25\n8246802\nGomez\n78\n1\n5\n35999111\nDiaz\n19\n5\n120\n12468024\nRuiz\n70\n3\n40\n40555777\nLopez\n33\n1\n10\n-1",
  },
  {
    grupo: G, ref: "Simulacro 4", titulo: "App de delivery: pedidos y envíos",
    enunciado: `Una app de delivery opera en 8 zonas de la ciudad y dispone de una tabla con el costo de envío de cada zona. Realizar un programa que:
a) Lea y almacene la información de los pedidos del día. De cada pedido se lee: número de pedido, nombre del cliente, zona de entrega (1..8) y los productos que lo componen. De cada producto se lee el precio unitario y la cantidad; los productos de un pedido terminan con el precio 0 (que no se procesa). La lectura de pedidos finaliza con el número de pedido 0, que no debe procesarse.
b) Una vez almacenada la información, informar:
1. Para cada pedido, su número y el monto total a cobrar (productos más el costo de envío de su zona).
2. La zona que más facturó.
3. COMPLETO: La cantidad de pedidos que tienen más de 5 unidades en total.`,
    pista: "Lista de pedidos, y cada pedido con su propia lista de productos (lista dentro de lista). Al recorrer, para cada pedido recorrés sus productos para sumar monto y unidades. La facturación por zona es un vector [1..8] de reales.",
    sol: `program Delivery;
const
  CANT_ZONAS = 8;
type
  str30 = string[30];
  rangoZona = 1..CANT_ZONAS;
  vEnvios = array [rangoZona] of real;
  producto = record
    precio : real;
    cant : integer;
  end;
  listaProd = ^nodoProd;
  nodoProd = record
    dato : producto;
    sig : listaProd;
  end;
  pedido = record
    nro : integer;
    cliente : str30;
    zona : rangoZona;
    productos : listaProd;
  end;
  lista = ^nodo;
  nodo = record
    dato : pedido;
    sig : lista;
  end;

{ ---- se dispone: el costo de envío de cada zona (en una línea) ---- }
procedure cargarEnvios(var v : vEnvios);
var z : rangoZona;
begin
  for z := 1 to CANT_ZONAS do read(v[z]);
  readln;
end;

{ lee líneas "precio cantidad" hasta el precio 0 }
procedure leerProductos(var L : listaProd);
var
  p : producto;
  nue : listaProd;
begin
  L := nil;
  read(p.precio);
  while (p.precio <> 0) do begin
    readln(p.cant);
    new(nue);
    nue^.dato := p;
    nue^.sig := L;
    L := nue;
    read(p.precio);
  end;
  readln;
end;

procedure leerPedido(var p : pedido);
begin
  readln(p.nro);
  if (p.nro <> 0) then begin
    readln(p.cliente);
    readln(p.zona);
    leerProductos(p.productos);
  end;
end;

procedure cargarPedidos(var L : lista);             { a }
var
  p : pedido;
  nue : lista;
begin
  L := nil;
  leerPedido(p);
  while (p.nro <> 0) do begin
    new(nue);
    nue^.dato := p;
    nue^.sig := L;
    L := nue;
    leerPedido(p);
  end;
end;

{ suma el monto y las unidades de un pedido }
procedure totales(P : listaProd; var monto : real; var unidades : integer);
begin
  monto := 0;
  unidades := 0;
  while (P <> nil) do begin
    monto := monto + P^.dato.precio * P^.dato.cant;
    unidades := unidades + P^.dato.cant;
    P := P^.sig;
  end;
end;

procedure informar(L : lista; envios : vEnvios);    { b }
var
  fact : vEnvios;
  z, zMax : rangoZona;
  monto : real;
  unidades, cantGrandes : integer;
begin
  for z := 1 to CANT_ZONAS do fact[z] := 0;
  cantGrandes := 0;
  writeln('1) Monto de cada pedido:');
  while (L <> nil) do begin
    totales(L^.dato.productos, monto, unidades);
    monto := monto + envios[L^.dato.zona];
    writeln('   Pedido ', L^.dato.nro, ' (', L^.dato.cliente, '): $', monto:0:2);
    fact[L^.dato.zona] := fact[L^.dato.zona] + monto;
    if (unidades > 5) then cantGrandes := cantGrandes + 1;
    L := L^.sig;
  end;
  zMax := 1;
  for z := 2 to CANT_ZONAS do
    if (fact[z] > fact[zMax]) then zMax := z;
  writeln('2) Zona que más facturó: ', zMax, ' ($', fact[zMax]:0:2, ')');
  writeln('3) Pedidos con más de 5 unidades: ', cantGrandes);
end;

var
  envios : vEnvios;
  L : lista;
begin
  cargarEnvios(envios);
  cargarPedidos(L);
  informar(L, envios);
end.`,
    entrada: "500 700 900 600 800 1000 1200 650\n101\nAna\n3\n4500 2\n1200 3\n0\n102\nLuis\n7\n15000 1\n0\n103\nSofia\n3\n800 6\n0\n0",
  },
  {
    grupo: G, ref: "Simulacro 5", titulo: "Torneo de fútbol: tabla de posiciones",
    enunciado: `La Liga Platense organiza un torneo de 16 equipos y dispone de una tabla con el nombre de cada equipo (1..16). Además, dispone de una estructura con todos los partidos jugados, sin ningún orden en particular. De cada partido se conoce: número de fecha (1..15), código del equipo local, código del equipo visitante, goles del local y goles del visitante.
Se pide:
a) Informar el nombre del equipo campeón (el que más puntos sumó: 3 por partido ganado, 1 por empate y 0 por derrota).
b) Generar una nueva estructura con los partidos en los que se convirtieron más de 4 goles, ordenada por número de fecha.
c) COMPLETO: Informar el nombre del equipo que recibió más goles en contra.`,
    pista: "Dos vectores [1..16]: puntos y goles en contra. Al recorrer los partidos, cada uno actualiza a los dos equipos que jugaron. En el mismo recorrido, si la suma de goles es > 4 lo insertás ordenado por fecha en la lista nueva.",
    sol: `program TorneoFutbol;
const
  CANT_EQUIPOS = 16;
type
  str30 = string[30];
  rangoEquipo = 1..CANT_EQUIPOS;
  vNombres = array [rangoEquipo] of str30;
  vCant = array [rangoEquipo] of integer;
  partido = record
    fecha : integer;
    local, visitante : rangoEquipo;
    golesL, golesV : integer;
  end;
  lista = ^nodo;
  nodo = record
    dato : partido;
    sig : lista;
  end;

{ ---- se dispone: los nombres de los 16 equipos ---- }
procedure cargarNombres(var v : vNombres);
var i : rangoEquipo;
begin
  for i := 1 to CANT_EQUIPOS do readln(v[i]);
end;

{ ---- se dispone: los partidos. Lee "fecha local visitante golesL
       golesV" por línea, hasta la fecha 0 ---- }
procedure cargarPartidos(var L : lista);
var
  p : partido;
  nue : lista;
begin
  L := nil;
  read(p.fecha);
  while (p.fecha <> 0) do begin
    readln(p.local, p.visitante, p.golesL, p.golesV);
    new(nue);
    nue^.dato := p;
    nue^.sig := L;
    L := nue;
    read(p.fecha);
  end;
end;

procedure insertarPorFecha(var L : lista; p : partido);
var nue, ant, act : lista;
begin
  new(nue);
  nue^.dato := p;
  ant := L;
  act := L;
  while (act <> nil) and (act^.dato.fecha <= p.fecha) do begin
    ant := act;
    act := act^.sig;
  end;
  if (act = L) then L := nue else ant^.sig := nue;
  nue^.sig := act;
end;

function posMax(v : vCant) : integer;
var i, pos : integer;
begin
  pos := 1;
  for i := 2 to CANT_EQUIPOS do
    if (v[i] > v[pos]) then pos := i;
  posMax := pos;
end;

procedure procesar(L : lista; nombres : vNombres; var goleados : lista);
var
  puntos, enContra : vCant;
  i : rangoEquipo;
begin
  for i := 1 to CANT_EQUIPOS do begin
    puntos[i] := 0;
    enContra[i] := 0;
  end;
  goleados := nil;
  while (L <> nil) do begin
    if (L^.dato.golesL > L^.dato.golesV) then
      puntos[L^.dato.local] := puntos[L^.dato.local] + 3
    else if (L^.dato.golesL < L^.dato.golesV) then
      puntos[L^.dato.visitante] := puntos[L^.dato.visitante] + 3
    else begin
      puntos[L^.dato.local] := puntos[L^.dato.local] + 1;
      puntos[L^.dato.visitante] := puntos[L^.dato.visitante] + 1;
    end;
    enContra[L^.dato.local] := enContra[L^.dato.local] + L^.dato.golesV;
    enContra[L^.dato.visitante] := enContra[L^.dato.visitante] + L^.dato.golesL;
    if (L^.dato.golesL + L^.dato.golesV > 4) then insertarPorFecha(goleados, L^.dato);
    L := L^.sig;
  end;
  i := posMax(puntos);
  writeln('a) Campeón: ', nombres[i], ' con ', puntos[i], ' puntos');
  i := posMax(enContra);
  writeln('c) Más goles en contra: ', nombres[i], ' (', enContra[i], ')');
end;

procedure imprimir(L : lista; nombres : vNombres);
begin
  writeln('b) Partidos con más de 4 goles:');
  while (L <> nil) do begin
    writeln('   Fecha ', L^.dato.fecha, ': ', nombres[L^.dato.local], ' ', L^.dato.golesL,
            ' - ', L^.dato.golesV, ' ', nombres[L^.dato.visitante]);
    L := L^.sig;
  end;
end;

var
  nombres : vNombres;
  L, goleados : lista;
begin
  cargarNombres(nombres);
  cargarPartidos(L);
  procesar(L, nombres, goleados);
  imprimir(goleados, nombres);
end.`,
    entrada: "Estudiantes\nGimnasia\nCambaceres\nVilla San Carlos\nDefensores\nCity Bell\nTolosa\nGonnet\nBerisso\nEnsenada\nLos Hornos\nRingueletti\nAbasto\nOlmos\nMelchor Romero\nArana\n3 1 2 4 2\n1 2 1 1 1\n2 1 3 2 0\n1 4 5 3 3\n3 5 1 0 1\n2 2 6 5 1\n0",
  },
];

import Usuario from "./Usuario";

export default function ListaUsuarios() {
  return (
    <div>
      <Usuario nome="Antonio" idade={25} />
      <Usuario nome="Maria" idade={20} />
      <Usuario nome="João" idade={30} />
    </div>
  );
}
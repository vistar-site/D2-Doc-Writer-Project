function MapEmbed({ mapUrl }) {
  //w-[430px] h-sm md:min-h-[250px]  md:min-w-[700px]
  return (
    <div class="bg-white p-3 rounded-lg shadow-xl">
      <h4 class="text-center text-xl font-bold mb-4">Sample Map</h4>
      <img src={mapUrl} alt="Embedded map" class="w-full h-auto rounded-md" />
    </div>
  );
}

export default MapEmbed;

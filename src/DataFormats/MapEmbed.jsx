function MapEmbed({ mapUrl }) {
  return (
    <div class="bg-gray-100 flex flex-col items-center justify-center gap-3 p-2 rounded-lg shadow-md mb-5">
      <h4 class="text-center text-xl font-bold">Sample Map</h4>
      <img src={mapUrl} alt="Embedded map" class="w-[430px] h-sm md:min-h-[250px]  md:min-w-[768px] object-fill" />
    </div>
  );
}

export default MapEmbed;

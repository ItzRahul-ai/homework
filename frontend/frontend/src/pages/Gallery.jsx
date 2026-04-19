import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { useFetch } from '../hooks/useFetch';

export default function Gallery() {
  const { data: images, loading, error } = useFetch('/gallery');
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-xl text-indigo-100">
              Explore our campus life and student activities
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading && <Loader />}
            {error && <ErrorMessage message={error} />}

            {!loading && !error && images.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No images found</p>
              </div>
            )}

            {!loading && !error && images.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((item, index) => (
                  <div
                    key={item.id || item._id || index}
                    onClick={() => setSelectedImage(item)}
                    className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <img
                      src={item.image || item.url || 'https://via.placeholder.com/400x300'}
                      alt={item.title || `Gallery image ${index + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {item.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <p className="text-white font-semibold">{item.title}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
          >
            &times;
          </button>
          <img
            src={selectedImage.image || selectedImage.url}
            alt={selectedImage.title}
            className="max-w-full max-h-full object-contain"
          />
          {selectedImage.title && (
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <p className="text-white text-xl font-semibold">
                {selectedImage.title}
              </p>
            </div>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
}

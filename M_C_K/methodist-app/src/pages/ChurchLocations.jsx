import { MapPin, Phone, Clock, MapPinCheck } from 'lucide-react';
import { PageHero } from './About';

export default function ChurchLocations() {
  const locations = [
    {
      name: 'Main Campus',
      address: '123 Grace Avenue, Springfield, IL 62701',
      phone: '(217) 555-0123',
      services: ['8:00 AM Sunday', '10:30 AM Sunday', '7:00 PM Wednesday'],
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Downtown Branch',
      address: '456 Oak Street, Springfield, IL 62701',
      phone: '(217) 555-0456',
      services: ['9:00 AM Sunday', '6:00 PM Friday'],
      image: 'https://images.pexels.com/photos/1825206/pexels-photo-1825206.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Northside Community Center',
      address: '789 Park Lane, Springfield, IL 62701',
      phone: '(217) 555-0789',
      services: ['10:00 AM Sunday', '7:00 PM Wednesday'],
      image: 'https://images.pexels.com/photos/416530/pexels-photo-416530.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  return (
    <>
      <PageHero
        title="Church Locations"
        subtitle="Visit us at one of our welcoming locations throughout the community."
        image="https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Visit Our Locations
            </h2>
            <p className="text-lg text-stone-600">
              Find a convenient location near you and join our church community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <img 
                  src={location.image} 
                  alt={location.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-stone-900 mb-4">
                    {location.name}
                  </h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex gap-3">
                      <MapPin className="text-amber-500 flex-shrink-0" size={20} />
                      <p className="text-stone-600">{location.address}</p>
                    </div>
                    
                    <div className="flex gap-3">
                      <Phone className="text-amber-500 flex-shrink-0" size={20} />
                      <a href={`tel:${location.phone}`} className="text-amber-500 hover:text-amber-600">
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h4 className="font-semibold text-stone-900 mb-3 flex items-center gap-2">
                      <Clock size={18} className="text-amber-500" />
                      Service Times
                    </h4>
                    <ul className="space-y-2">
                      {location.services.map((service, idx) => (
                        <li key={idx} className="text-stone-600 flex items-center gap-2">
                          <span className="text-amber-500">•</span>
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full mt-6 bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-700 transition">
                    Get Directions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MapPinCheck className="mx-auto mb-4 text-amber-600" size={48} />
          <h3 className="text-2xl font-bold text-stone-900 mb-2">
            Can't find your nearest location?
          </h3>
          <p className="text-stone-600 mb-6">
            Contact our main office and we'll help you find the perfect location for you.
          </p>
          <a href="/contact" className="inline-block bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition">
            Get in Touch
          </a>
        </div>
      </section>
    </>
  );
}

import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { eventService } from '../services/api'
import socket from '../services/socket'

const EventDetailsPage = () => {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvent()

    // Join event room for real-time updates
    socket.emit('joinEvent', id)

    // Listen for real-time updates
    socket.on('eventUpdated', (updatedEvent) => {
      if (updatedEvent.id === parseInt(id)) {
        setEvent(updatedEvent)
      }
    })

    socket.on('bookingCreated', () => {
      fetchEvent() // Refresh event data
    })

    return () => {
      socket.emit('leaveEvent', id)
      socket.off('eventUpdated')
      socket.off('bookingCreated')
    }
  }, [id])

  const fetchEvent = async () => {
    try {
      setLoading(true)
      const response = await eventService.getById(id)
      setEvent(response.data)
    } catch (error) {
      console.error('Error fetching event:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Event not found</h2>
          <Link to="/events" className="text-indigo-600 hover:underline">
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            {/* Event Image */}
            <div className="relative h-96 bg-gradient-to-br from-indigo-500 to-purple-500">
              {event.img && (
                <img
                  src={event.img}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                  <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-4xl font-bold mb-4 text-gray-800"
                  >
                    {event.title}
                  </motion.h1>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <span className="mr-3 text-2xl">📅</span>
                      <div>
                        <p className="font-semibold">Date & Time</p>
                        <p>{format(new Date(event.date), 'EEEE, MMMM dd, yyyy')}</p>
                        <p>{format(new Date(event.date), 'h:mm a')}</p>
                      </div>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <span className="mr-3 text-2xl">📍</span>
                      <div>
                        <p className="font-semibold">Location</p>
                        <a
                          href={googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {event.location}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <span className="mr-3 text-2xl">💰</span>
                      <div>
                        <p className="font-semibold">Price</p>
                        <p className="text-2xl font-bold text-indigo-600">${event.price}</p>
                      </div>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <span className="mr-3 text-2xl">🎫</span>
                      <div>
                        <p className="font-semibold">Availability</p>
                        <p>
                          {event.available_seats} of {event.total_seats} seats available
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${(event.available_seats / event.total_seats) * 100}%`,
                            }}
                            className="bg-indigo-600 h-2 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-2xl font-semibold mb-3 text-gray-800">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  </div>

                  {/* Google Maps Integration */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-semibold mb-3 text-gray-800">Location Map</h3>
                    <div className="rounded-lg overflow-hidden h-64 bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
                      {import.meta.env.VITE_GOOGLE_MAPS_API_KEY ? (
                        <iframe
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          style={{ border: 0 }}
                          src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(event.location)}`}
                          allowFullScreen
                          title="Event Location Map"
                        />
                      ) : (
                        <div className="text-center p-6">
                          <p className="text-gray-600 mb-4">View location on Google Maps</p>
                          <a
                            href={googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
                          >
                            Open in Google Maps
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Booking Card */}
                <div className="lg:col-span-1">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl p-6 text-white sticky top-24"
                  >
                    <h3 className="text-2xl font-bold mb-4">Book Your Tickets</h3>
                    <div className="mb-6">
                      <p className="text-3xl font-bold mb-2">${event.price}</p>
                      <p className="text-indigo-100">per ticket</p>
                    </div>

                    {event.available_seats > 0 ? (
                      <Link
                        to={`/booking/${event.id}`}
                        className="block w-full text-center px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors mb-4"
                      >
                        Book Now
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="block w-full text-center px-6 py-3 bg-gray-400 text-white rounded-lg font-semibold cursor-not-allowed mb-4"
                      >
                        Sold Out
                      </button>
                    )}

                    <div className="text-sm text-indigo-100">
                      <p>✓ Instant confirmation</p>
                      <p>✓ Secure payment</p>
                      <p>✓ QR code ticket</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default EventDetailsPage


import React, { useState, useMemo } from 'react'
import { Phone, MapPin, Search, Filter, AlertCircle, Clock } from 'lucide-react'

// Comprehensive emergency contacts database with national and regional contacts
const EMERGENCY_CONTACTS = [
  // National Level Contacts
  {
    id: 'national_emergency',
    name: 'National Emergency',
    number: '112',
    category: 'General',
    region: 'National',
    description: 'Unified emergency number for all emergencies',
    availability: '24/7',
    type: 'police|fire|ambulance',
  },
  {
    id: 'national_police',
    name: 'Police Control Room',
    number: '100',
    category: 'Police',
    region: 'National',
    description: 'Direct line to police emergency services',
    availability: '24/7',
    type: 'police',
  },
  {
    id: 'national_fire',
    name: 'Fire Department',
    number: '101',
    category: 'Fire',
    region: 'National',
    description: 'Fire emergency and rescue services',
    availability: '24/7',
    type: 'fire',
  },
  {
    id: 'national_ambulance',
    name: 'Ambulance Services',
    number: '102',
    category: 'Ambulance',
    region: 'National',
    description: 'Medical emergency and ambulance services',
    availability: '24/7',
    type: 'ambulance',
  },
  {
    id: 'ndma',
    name: 'National Disaster Management Authority',
    number: '1078',
    category: 'Disaster Response',
    region: 'National',
    description: 'Disaster management and coordination',
    availability: '24/7',
    type: 'disaster',
  },
  {
    id: 'women_helpline',
    name: 'Women Safety Helpline',
    number: '1091',
    category: 'Women Safety',
    region: 'National',
    description: 'Women in distress assistance',
    availability: '24/7',
    type: 'safety',
  },
  {
    id: 'child_helpline',
    name: 'Childline India',
    number: '1098',
    category: 'Child Safety',
    region: 'National',
    description: 'Child abuse and trafficking support',
    availability: '24/7',
    type: 'safety',
  },
  {
    id: 'disaster_helpline',
    name: 'Disaster Helpline',
    number: '011-26701911',
    category: 'Disaster Response',
    region: 'National',
    description: 'National Disaster Response Force helpline',
    availability: '24/7',
    type: 'disaster',
  },

  // Regional - Delhi
  {
    id: 'delhi_police',
    name: 'Delhi Police Control',
    number: '011-23343323',
    category: 'Police',
    region: 'Delhi',
    description: 'Delhi police emergency coordination',
    availability: '24/7',
    type: 'police',
  },
  {
    id: 'delhi_fire',
    name: 'Delhi Fire Services',
    number: '011-23352222',
    category: 'Fire',
    region: 'Delhi',
    description: 'Delhi fire emergency services',
    availability: '24/7',
    type: 'fire',
  },
  {
    id: 'delhi_ambulance',
    name: 'Delhi Ambulance (108)',
    number: '108',
    category: 'Ambulance',
    region: 'Delhi',
    description: 'Emergency medical services in Delhi',
    availability: '24/7',
    type: 'ambulance',
  },

  // Regional - Mumbai
  {
    id: 'mumbai_police',
    name: 'Mumbai Police Control',
    number: '022-26161606',
    category: 'Police',
    region: 'Mumbai',
    description: 'Mumbai police emergency services',
    availability: '24/7',
    type: 'police',
  },
  {
    id: 'mumbai_fire',
    name: 'Mumbai Fire Brigade',
    number: '022-23890555',
    category: 'Fire',
    region: 'Mumbai',
    description: 'Mumbai fire emergency services',
    availability: '24/7',
    type: 'fire',
  },
  {
    id: 'mumbai_ambulance',
    name: 'Mumbai Ambulance Services',
    number: '022-30636060',
    category: 'Ambulance',
    region: 'Mumbai',
    description: 'Emergency medical services in Mumbai',
    availability: '24/7',
    type: 'ambulance',
  },

  // Regional - Bangalore
  {
    id: 'bangalore_police',
    name: 'Bangalore Police',
    number: '080-22263625',
    category: 'Police',
    region: 'Bangalore',
    description: 'Bangalore police emergency services',
    availability: '24/7',
    type: 'police',
  },
  {
    id: 'bangalore_fire',
    name: 'Bangalore Fire Services',
    number: '080-22293444',
    category: 'Fire',
    region: 'Bangalore',
    description: 'Bangalore fire emergency services',
    availability: '24/7',
    type: 'fire',
  },
  {
    id: 'bangalore_ambulance',
    name: 'Bangalore Ambulance',
    number: '080-22244555',
    category: 'Ambulance',
    region: 'Bangalore',
    description: 'Emergency medical services in Bangalore',
    availability: '24/7',
    type: 'ambulance',
  },

  // Regional - Kolkata
  {
    id: 'kolkata_police',
    name: 'Kolkata Police',
    number: '033-22882222',
    category: 'Police',
    region: 'Kolkata',
    description: 'Kolkata police emergency services',
    availability: '24/7',
    type: 'police',
  },
  {
    id: 'kolkata_fire',
    name: 'Kolkata Fire Brigade',
    number: '033-22871144',
    category: 'Fire',
    region: 'Kolkata',
    description: 'Kolkata fire emergency services',
    availability: '24/7',
    type: 'fire',
  },

  // Disaster and Special Services
  {
    id: 'railway_helpline',
    name: 'Railway Emergency Helpline',
    number: '138',
    category: 'Disaster Response',
    region: 'National',
    description: 'Railway accidents and emergencies',
    availability: '24/7',
    type: 'disaster',
  },
  {
    id: 'poison_control',
    name: 'Poison Control Centre',
    number: '1800-11-6117',
    category: 'Medical Emergency',
    region: 'National',
    description: 'Poison and toxin emergency assistance',
    availability: '24/7',
    type: 'medical',
  },
  {
    id: 'mental_health',
    name: 'Mental Health Crisis Line',
    number: '9152987821',
    category: 'Mental Health',
    region: 'National',
    description: 'Mental health and suicide prevention support',
    availability: '24/7',
    type: 'health',
  },
]

const CATEGORIES = ['General', 'Police', 'Fire', 'Ambulance', 'Disaster Response', 'Medical Emergency', 'Women Safety', 'Child Safety', 'Mental Health']
const REGIONS = ['National', 'Delhi', 'Mumbai', 'Bangalore', 'Kolkata']

export default function EmergencyContacts() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [showFilters, setShowFilters] = useState(false)

  // Filter and search contacts
  const filteredContacts = useMemo(() => {
    return EMERGENCY_CONTACTS.filter(contact => {
      const matchSearch = 
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchCategory = selectedCategory === 'All' || contact.category === selectedCategory
      const matchRegion = selectedRegion === 'All' || contact.region === selectedRegion

      return matchSearch && matchCategory && matchRegion
    })
  }, [searchQuery, selectedCategory, selectedRegion])

  // Group contacts by region
  const groupedByRegion = useMemo(() => {
    const groups = {}
    filteredContacts.forEach(contact => {
      if (!groups[contact.region]) {
        groups[contact.region] = []
      }
      groups[contact.region].push(contact)
    })
    return groups
  }, [filteredContacts])

  const handleCall = (number) => {
    const cleanNumber = number.replace(/\D/g, '')
    window.location.href = `tel:${cleanNumber}`
  }

  const getCategoryColor = (category) => {
    const colors = {
      'General': '#3b82f6',
      'Police': '#3b82f6',
      'Fire': '#ef4444',
      'Ambulance': '#22c55e',
      'Disaster Response': '#a855f7',
      'Medical Emergency': '#22c55e',
      'Women Safety': '#ec4899',
      'Child Safety': '#f59e0b',
      'Mental Health': '#8b5cf6',
    }
    return colors[category] || '#6b7280'
  }

  return (
    <>
      <div className="hero">
        <h1 className="hero__title">
          Emergency Contacts <span className="hero__accent">— instant access</span>
        </h1>
        <p className="hero__subtitle">
          Quick access to national and regional emergency services. One-tap calling for immediate help.
        </p>
      </div>

      <div className="page-content">
        {/* Search Bar */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '24px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <div style={{
            flex: 1,
            minWidth: '250px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
          }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '12px',
              color: 'var(--text-faint)',
              pointerEvents: 'none',
            }} />
            <input
              type="text"
              placeholder="Search by name, number, or service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px 10px 40px',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text)',
                fontSize: '14px',
              }}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              padding: '10px 16px',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              backgroundColor: showFilters ? 'var(--text-faint)' : 'var(--bg-secondary)',
              color: 'var(--text)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px',
            marginBottom: '24px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border)',
          }}>
            {/* Category Filter */}
            <div>
              <label style={{
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'uppercase',
                color: 'var(--text-faint)',
                marginBottom: '8px',
                display: 'block',
              }}>
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Region Filter */}
            <div>
              <label style={{
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'uppercase',
                color: 'var(--text-faint)',
                marginBottom: '8px',
                display: 'block',
              }}>
                Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
              >
                <option value="All">All Regions</option>
                {REGIONS.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            {/* Results Counter */}
            <div style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '12px',
            }}>
              <div style={{
                fontSize: '13px',
                color: 'var(--text-faint)',
              }}>
                <strong style={{ color: 'var(--text)' }}>{filteredContacts.length}</strong> result{filteredContacts.length !== 1 ? 's' : ''}
              </div>
              {(selectedCategory !== 'All' || selectedRegion !== 'All' || searchQuery) && (
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('All')
                    setSelectedRegion('All')
                  }}
                  style={{
                    fontSize: '12px',
                    color: 'var(--accent)',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    textDecoration: 'underline',
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Contacts Display */}
        {filteredContacts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border)',
          }}>
            <AlertCircle size={48} style={{ color: 'var(--text-faint)', marginBottom: '16px', opacity: 0.5 }} />
            <p style={{ color: 'var(--text-faint)', fontSize: '15px' }}>
              No emergency contacts found. Try adjusting your filters or search query.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '24px' }}>
            {Object.entries(groupedByRegion).map(([region, contacts]) => (
              <div key={region}>
                <h2 style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  marginBottom: '12px',
                  color: 'var(--text-faint)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  {region}
                </h2>
                <div className="panel panel--bright">
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '16px',
                  }}>
                    {contacts.map(contact => (
                      <div
                        key={contact.id}
                        style={{
                          padding: '16px',
                          borderRadius: '12px',
                          border: '1px solid var(--border)',
                          backgroundColor: 'var(--bg)',
                          transition: 'all 0.2s ease',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = getCategoryColor(contact.category)
                          e.currentTarget.style.boxShadow = `0 0 12px ${getCategoryColor(contact.category)}20`
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border)'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        {/* Header */}
                        <div style={{ marginBottom: '12px' }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '6px',
                          }}>
                            <span style={{
                              display: 'inline-block',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              backgroundColor: getCategoryColor(contact.category),
                            }} />
                            <span style={{
                              fontSize: '11px',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              color: getCategoryColor(contact.category),
                            }}>
                              {contact.category}
                            </span>
                          </div>
                          <h3 style={{
                            fontSize: '15px',
                            fontWeight: 600,
                            color: 'var(--text)',
                            margin: 0,
                          }}>
                            {contact.name}
                          </h3>
                        </div>

                        {/* Description */}
                        <p style={{
                          fontSize: '13px',
                          color: 'var(--text-faint)',
                          margin: '8px 0',
                          lineHeight: '1.4',
                        }}>
                          {contact.description}
                        </p>

                        {/* Phone Number */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginY: '12px',
                          padding: '12px',
                          backgroundColor: `${getCategoryColor(contact.category)}15`,
                          borderRadius: '8px',
                          marginBottom: '12px',
                        }}>
                          <Phone size={16} style={{ color: getCategoryColor(contact.category), flexShrink: 0 }} />
                          <span style={{
                            fontSize: '16px',
                            fontWeight: 700,
                            color: getCategoryColor(contact.category),
                            fontFamily: 'monospace',
                          }}>
                            {contact.number}
                          </span>
                        </div>

                        {/* Availability */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          color: 'var(--text-faint)',
                          marginBottom: '12px',
                        }}>
                          <Clock size={14} />
                          <span>{contact.availability}</span>
                        </div>

                        {/* Call Button */}
                        <button
                          onClick={() => handleCall(contact.number)}
                          style={{
                            width: '100%',
                            padding: '10px 16px',
                            backgroundColor: getCategoryColor(contact.category),
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            transition: 'opacity 0.2s ease',
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                        >
                          <Phone size={16} />
                          Call Now
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Box */}
        <div style={{
          marginTop: '32px',
          padding: '16px',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: '12px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start',
        }}>
          <AlertCircle size={20} style={{ color: '#3b82f6', flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '13px', color: 'var(--text)', lineHeight: '1.6' }}>
            <strong>Emergency Numbers:</strong> Always dial 112 for immediate emergencies. The emergency directory provides additional specialized services and regional contacts for specific situations.
          </div>
        </div>
      </div>
    </>
  )
}

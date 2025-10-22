import React from 'react';

const Card = ({ 
  icon, 
  title, 
  description, 
  onClick,
  variant = "default",
  size = "medium",
  disabled = false,
  className = "",
  ...props 
}) => {
  const getCardStyles = () => {
    const baseStyles = "backdrop-blur-2xl border rounded-2xl transition-all duration-500 cursor-pointer group relative overflow-hidden";
    
    const sizeStyles = {
      small: "p-4",
      medium: "p-6",
      large: "p-8"
    };

    const variantStyles = {
      default: "bg-black/40 border-pink-500/25 hover:bg-black/60 hover:border-pink-400/50 hover:shadow-2xl hover:-translate-y-1 hover:shadow-pink-500/25",
      elevated: "bg-black/50 border-pink-500/30 hover:bg-black/70 hover:border-pink-400/60 hover:shadow-2xl hover:-translate-y-2 shadow-xl shadow-pink-500/20",
      gradient: "bg-gradient-to-br from-pink-500/10 to-rose-500/5 border-pink-500/25 hover:from-pink-500/15 hover:to-rose-500/10 hover:border-pink-400/50 hover:shadow-2xl hover:-translate-y-1",
      outline: "bg-transparent border-pink-500/40 hover:bg-pink-500/10 hover:border-pink-500/60 hover:shadow-2xl hover:-translate-y-1"
    };

    const disabledStyles = disabled ? "opacity-50 cursor-not-allowed hover:transform-none hover:shadow-none hover:border-pink-500/25" : "";

    return `
      ${baseStyles}
      ${sizeStyles[size]}
      ${variantStyles[variant]}
      ${disabledStyles}
      ${className}
    `;
  };

  const getIconSize = () => {
    const sizes = {
      small: "text-2xl",
      medium: "text-3xl",
      large: "text-4xl"
    };
    return sizes[size];
  };

  const getTitleSize = () => {
    const sizes = {
      small: "text-lg font-black",
      medium: "text-xl font-black",
      large: "text-2xl font-black"
    };
    return sizes[size];
  };

  return (
    <div 
      className={getCardStyles()} 
      onClick={disabled ? undefined : onClick}
      role={onClick ? "button" : "article"}
      tabIndex={onClick && !disabled ? 0 : -1}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick && !disabled) {
          e.preventDefault();
          onClick();
        }
      }}
      {...props}
    >
      {/* Background Glow Effect */}
      {!disabled && (
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-rose-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
      )}
      
      {/* Animated Circuit Pattern Overlay */}
      {!disabled && (
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_29px,rgba(255,42,109,0.03)_30px,transparent_31px),linear-gradient(transparent_29px,rgba(255,42,109,0.03)_30px,transparent_31px)] bg-[size:40px_40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"></div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        <div className={`${getIconSize()} mb-4 text-pink-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 ${disabled ? 'group-hover:scale-100 group-hover:rotate-0' : ''}`}>
          {icon}
        </div>
        
        <h3 className={`${getTitleSize()} mb-3 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent group-hover:from-pink-300 group-hover:to-rose-300 transition-all duration-300 ${disabled ? 'group-hover:from-pink-400 group-hover:to-rose-400' : ''} tracking-tight`}>
          {title}
        </h3>
        
        <p className="text-gray-300 leading-relaxed text-sm sm:text-base font-light">
          {description}
        </p>
        
        {/* CTA Indicator */}
        {!disabled && (
          <div className="mt-4 sm:mt-6 flex items-center text-pink-400 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300">
            <span className="text-sm font-semibold">Explore</span>
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </div>
        )}

        {/* Disabled State Indicator */}
        {disabled && (
          <div className="mt-4 flex items-center text-gray-500">
            <span className="text-sm font-medium bg-gradient-to-r from-gray-500 to-gray-600 bg-clip-text text-transparent">
              Coming soon
            </span>
          </div>
        )}
      </div>

      {/* Hover Border Effect */}
      {!disabled && (
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-pink-500/0 via-pink-500/0 to-rose-500/0 group-hover:from-pink-500/20 group-hover:via-pink-500/10 group-hover:to-rose-500/20 transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10"></div>
      )}

      {/* Pulse Effect for Elevated Variant */}
      {variant === "elevated" && !disabled && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500/10 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-slow"></div>
      )}
    </div>
  );
};

export default Card;
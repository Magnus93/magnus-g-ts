import React from "react";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Props {
    images: string[]
    alt: string
}

interface State {
    index: number
}

/**
 * Shows one image at a time with previous/next buttons and dots.
 * Only the current image is rendered, so large images (e.g. GIFs) are not
 * downloaded until the viewer navigates to them.
 */
class ImageCarousel extends React.Component<Props, State> {
    state: State = { index: 0 };

    go(index: number) {
        const count = this.props.images.length;
        this.setState({ index: (index + count) % count });
    }

    onKeyDown(event: React.KeyboardEvent) {
        if (event.key === "ArrowLeft") {
            this.go(this.state.index - 1);
        } else if (event.key === "ArrowRight") {
            this.go(this.state.index + 1);
        }
    }

    render() {
        const { images, alt } = this.props;
        const { index } = this.state;
        return (
            <div
                className="carousel"
                role="region"
                aria-roledescription="carousel"
                aria-label={`${alt} images`}
                tabIndex={0}
                onKeyDown={this.onKeyDown.bind(this)}
            >
                <div className="carousel__viewport">
                    <img
                        key={images[index]}
                        className="container__imgdiv__img carousel__img"
                        src={images[index]}
                        alt={`${alt} (${index + 1} of ${images.length})`}
                        loading="lazy"
                    />
                    <button
                        type="button"
                        className="carousel__arrow carousel__arrow--prev"
                        onClick={() => this.go(index - 1)}
                        aria-label="Previous image"
                    >
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>
                    <button
                        type="button"
                        className="carousel__arrow carousel__arrow--next"
                        onClick={() => this.go(index + 1)}
                        aria-label="Next image"
                    >
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                    <span className="carousel__counter">{index + 1} / {images.length}</span>
                </div>
                <div className="carousel__dots">
                    {images.map((image, i) => (
                        <button
                            type="button"
                            key={image}
                            className={`carousel__dot ${i === index ? "active" : ""}`}
                            onClick={() => this.go(i)}
                            aria-label={`Show image ${i + 1}`}
                            aria-current={i === index}
                        />
                    ))}
                </div>
            </div>
        );
    }
}

export default ImageCarousel;

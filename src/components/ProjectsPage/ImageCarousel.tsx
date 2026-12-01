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
 * Shows one image at a time with previous/next buttons, dots and native
 * swiping. The images sit side by side in a horizontally scrolling track with
 * CSS scroll snap, so the browser handles touch, momentum and snapping.
 * Buttons and dots scroll the track; an IntersectionObserver keeps the dots
 * and counter in sync after a swipe.
 */
class ImageCarousel extends React.Component<Props, State> {
    state: State = { index: 0 };
    track = React.createRef<HTMLDivElement>();
    observer?: IntersectionObserver;

    componentDidMount() {
        const track = this.track.current;
        if (!track || !("IntersectionObserver" in window)) {
            return;
        }
        // A slide counts as current once most of it is in view
        this.observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = Number((entry.target as HTMLElement).dataset.index);
                        this.setState({ index });
                    }
                });
            },
            { root: track, threshold: 0.6 }
        );
        Array.from(track.children).forEach(slide => this.observer?.observe(slide));
    }

    componentWillUnmount() {
        this.observer?.disconnect();
    }

    go(index: number) {
        const track = this.track.current;
        const count = this.props.images.length;
        const target = (index + count) % count;
        this.setState({ index: target });
        // Every slide is exactly as wide as the track
        track?.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
    }

    onKeyDown(event: React.KeyboardEvent) {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            this.go(this.state.index - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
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
                    <div className="carousel__track" ref={this.track} tabIndex={-1}>
                        {images.map((image, i) => (
                            <div className="carousel__slide" key={image} data-index={i}>
                                <img
                                    className="container__imgdiv__img carousel__img"
                                    src={image}
                                    alt={`${alt} (${i + 1} of ${images.length})`}
                                    // Off-screen slides (e.g. large GIFs) load only when near view
                                    loading={i === 0 ? "eager" : "lazy"}
                                />
                            </div>
                        ))}
                    </div>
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

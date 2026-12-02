package main

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"time"

	"github.com/hisuvo/portfolio-backend/internal/config"
)

func main() {

	

	cnfg := config.LoadEnv()
	s := http.Server{
		Addr: ":"+cnfg.PORT,
		IdleTimeout: 130*time.Second,
		ReadTimeout: 1*time.Second,
		WriteTimeout: 1*time.Second,
	}

	http.Handle("/", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		data, err := io.ReadAll(r.Body)

		if err != nil {
			log.Fatal(w, "Ooops", err.Error() )
		}

		fmt.Fprintf(w, "Hello %s\n", data)
	}))

	http.Handle("/goodbye", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		data, err := io.ReadAll(r.Body)

		if err != nil {
			log.Fatal(w, "Ooops", err.Error() )
		}

		fmt.Fprintf(w, "Good Bye %s\n", data)
	}))


	if err := s.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}
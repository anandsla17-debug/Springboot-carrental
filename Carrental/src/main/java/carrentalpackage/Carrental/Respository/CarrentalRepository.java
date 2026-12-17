package carrentalpackage.Carrental.Respository;

import carrentalpackage.Carrental.Entity.CarrentalEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CarrentalRepository extends JpaRepository<CarrentalEntity,Integer> {
}
